from flask import Flask, request, jsonify, send_from_directory, render_template
from flask_cors import CORS
import os
import json
from datetime import datetime
import requests
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
REPORTS_DIR = 'saved_reports'

if not os.path.exists(REPORTS_DIR):
    os.makedirs(REPORTS_DIR)

@app.route('/')
def index():
    """עמוד הבית - מציג את אפליקציית בניית הדוחות"""
    return render_template('index.html')

@app.route('/api/save-report', methods=['POST'])
def save_report():
    """שמירת דוח למערכת הקבצים"""
    try:
        data = request.json
        
        # Check if we are updating an existing report
        filename = data.get('filename')
        
        if not filename:
            # Generate new filename if not provided
            student_name = data.get('studentName', 'unknown').replace(' ', '_')
            timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
            filename = f"report_{student_name}_{timestamp}.json"
        
        # Ensure filename is safe (basic check)
        filename = os.path.basename(filename)
        
        filepath = os.path.join(REPORTS_DIR, filename)
        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        
        return jsonify({'success': True, 'filename': filename})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/load-report/<filename>', methods=['GET'])
def load_report(filename):
    """טעינת דוח מהמערכת"""
    try:
        filepath = os.path.join(REPORTS_DIR, filename)
        if not os.path.exists(filepath):
            return jsonify({'error': 'File not found'}), 404
        
        with open(filepath, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        return jsonify(data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/list-reports', methods=['GET'])
def list_reports():
    """רשימת כל הדוחות השמורים"""
    try:
        files = []
        for filename in os.listdir(REPORTS_DIR):
            if filename.endswith('.json'):
                filepath = os.path.join(REPORTS_DIR, filename)
                stat = os.stat(filepath)
                
                # קריאת שם התלמיד מהקובץ
                with open(filepath, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                    student_name = data.get('studentName', 'Unknown')
                
                files.append({
                    'filename': filename,
                    'studentName': student_name,
                    'size': stat.st_size,
                    'modified': datetime.fromtimestamp(stat.st_mtime).isoformat()
                })
        
        files.sort(key=lambda x: x['modified'], reverse=True)
        return jsonify(files)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/delete-report/<filename>', methods=['DELETE'])
def delete_report(filename):
    """מחיקת דוח"""
    try:
        filepath = os.path.join(REPORTS_DIR, filename)
        if os.path.exists(filepath):
            os.remove(filepath)
            return jsonify({'success': True})
        return jsonify({'error': 'File not found'}), 404
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/ai-feedback', methods=['POST'])
def ai_feedback():
    """
    קריאה ל-Gemini API - ה-API key מגיע מהלקוח או מהשרת
    """
    try:
        data = request.json

        # Extract API key from request if provided, otherwise use server's key
        api_key = data.pop('api_key', None) or GEMINI_API_KEY

        if not api_key:
            return jsonify({'error': 'API key not configured'}), 500

        api_url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key={api_key}"

        response = requests.post(
            api_url,
            json=data,
            headers={'Content-Type': 'application/json'},
            timeout=30
        )

        return jsonify(response.json()), response.status_code
    except requests.exceptions.Timeout:
        return jsonify({'error': 'Request timeout'}), 504
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("🚀 Starting Flask server...")
    print(f"📁 Reports directory: {os.path.abspath(REPORTS_DIR)}")
    print(f"🔑 API key configured: {'Yes' if GEMINI_API_KEY else 'No'}")
    print("🌐 Server running on http://localhost:5000")
    app.run(debug=True, host='0.0.0.0', port=5000)
