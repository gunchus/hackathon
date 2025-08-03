from ollama import chat, embed
from ollama import ChatResponse
import json 
import datetime

class AIScheduler:
    def __init__(self):
        pass

    @classmethod
    def suggest_schedule(cls, grade_level: int, interests: str, school_start: str, school_end: str):
        with open("prompt.txt", 'r', encoding='utf-8') as file:
            prompt_content = file.read()
        response: ChatResponse = chat(model='llama3.2', messages=[
            {
                'role': 'system',
                'content': prompt_content
            },
            {
                'role': 'user',
                'content': f"""
                    Input -
                        {{
                        "grade": {str(grade_level)},
                        "school start": {school_start},
                        "school end": {school_end},
                        "Interests": {interests}
                        }}
                    Output - 
                """
            }
        ]
        )

        print(response.message.content)
        try:
            schedule_response = json.loads(response.message.content)
            return schedule_response
        except:
            return {}

