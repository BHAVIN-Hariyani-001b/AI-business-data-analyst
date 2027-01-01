from pydantic import BaseModel


class ProjectRequest(BaseModel):
    model_config = {
        "json_schema_extra": {
            "example": {
                "project_name": "sales data analyst",
                "project_desc": "sales data .......",
            }
        }
    }

    project_name: str
    project_desc: str | None = None
