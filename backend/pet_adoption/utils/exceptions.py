from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings
import logging

logger = logging.getLogger(__name__)

def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)
    
    if response is not None:
        custom_response_data = {
            'success': False,
            'message': response.data.get('detail', str(exc)),
            'status_code': response.status_code,
        }
        
        if response.status_code >= 500:
            logger.error(f"Server error: {exc}")
            if not settings.DEBUG:
                custom_response_data['message'] = 'Internal server error'
        elif response.status_code == 400:
            if isinstance(response.data, dict):
                custom_response_data['errors'] = response.data
                custom_response_data['message'] = 'Validation error'
        elif response.status_code == 401:
            custom_response_data['message'] = 'Authentication required'
        elif response.status_code == 403:
            custom_response_data['message'] = 'Permission denied'
        elif response.status_code == 404:
            custom_response_data['message'] = 'Resource not found'
        
        response.data = custom_response_data
    
    return response
