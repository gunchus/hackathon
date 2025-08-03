from flask import Flask, json, jsonify, send_file, abort, request, Response, Request, make_response
from datetime import datetime
from AIScheduler import AIScheduler

api = Flask(__name__)
api.config['MAX_CONTENT_LENGTH'] = 256 * 1024 * 1024  # Example: 256 megabytes

# returns html 
@api.route('/scheduler', methods=['GET']) 
def api_scheduler():
    return send_file("ui/schedule.html")

@api.route('/resources/<file_name>', methods=['GET']) 
def api_resources(file_name):
    if file_name == "schedule.js":
        return send_file("ui/schedule.js", mimetype="application/javascript")
    elif file_name == "schedule.css":
        return send_file("ui/schedule.css", mimetype="text/css")
    else:
        abort(404, description="No such file name found")

def ampm_to_datetime(timeString:str):
    format_string = "%I:%M %p"

    current_date = datetime.now().date()
    newdatetime = datetime.strptime(timeString, format_string)
    
    return datetime.combine(current_date, newdatetime.time())

@api.route('/create_schedule', methods=['POST'])
def api_create_schedule():
    schedule_json = request.get_json(force=True, silent=True)
    """ appointments = [{
        "id": 1,
        "title": "Team Standup Meeting",
        "description": "Daily standup with the development team to discuss progress and blockers.",
        "startTime": datetime.now().timestamp(),
        "endTime": datetime.now().timestamp() + 1000,
    },
    {
        "id": 2,
        "title": "Team Standup Mee7uhting",
        "description": "Daily standup with djfafthe development team to discuss progress and blockers.",
        "startTime": datetime.now().timestamp(),
        "endTime": datetime.now().timestamp() + 1000,
    }] """

    grade_level = int(schedule_json["grade_level"])
    interests = schedule_json["interests"]
    school_start = "8:00 AM"
    school_end = "3:00 PM"

    schedules = AIScheduler.suggest_schedule(grade_level, interests, school_start, school_end)

    for schedule in schedules:
        schedule["startTime"] = ampm_to_datetime(schedule["startTime"]).timestamp()
        schedule["endTime"] = ampm_to_datetime(schedule["endTime"]).timestamp()

    return jsonify(schedules)

if __name__ == '__main__':
    api.run(port=8888)