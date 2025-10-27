# API Usage Examples

## Using curl commands

### 1. Health Check
```bash
curl http://localhost:3000/health
```

### 2. Get Available Images
```bash
curl http://localhost:3000/api/analysis/images
```

### 3. Analyze Text
```bash
curl -X POST http://localhost:3000/api/analysis/score \
  -H "Content-Type: application/json" \
  -d '{
    "userText": "A beautiful mountain scene with a lake reflecting the peaks",
    "imageId": "img_001"
  }'
```

## Using JavaScript/Fetch

### 1. Health Check
```javascript
fetch('http://localhost:3000/health')
  .then(response => response.json())
  .then(data => console.log(data));
```

### 2. Get Available Images
```javascript
fetch('http://localhost:3000/api/analysis/images')
  .then(response => response.json())
  .then(data => console.log(data));
```

### 3. Analyze Text
```javascript
const analyzeText = async (userText, imageId) => {
  const response = await fetch('http://localhost:3000/api/analysis/score', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      userText: userText,
      imageId: imageId
    })
  });
  
  const result = await response.json();
  return result;
};

// Usage
analyzeText("A beautiful mountain scene with a lake reflecting the peaks", "img_001")
  .then(result => console.log(result));
```

## Using Python requests

```python
import requests

# Health check
response = requests.get('http://localhost:3000/health')
print(response.json())

# Get images
response = requests.get('http://localhost:3000/api/analysis/images')
print(response.json())

# Analyze text
data = {
    "userText": "A beautiful mountain scene with a lake reflecting the peaks",
    "imageId": "img_001"
}
response = requests.post('http://localhost:3000/api/analysis/score', json=data)
print(response.json())
```

## Sample Response

```json
{
  "success": true,
  "data": {
    "imageId": "img_001",
    "imageUrl": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500",
    "originalDescription": "A serene mountain landscape with snow-capped peaks...",
    "userText": "A beautiful mountain scene with a lake reflecting the peaks",
    "score": 85,
    "feedback": "Good description! You captured the main elements...",
    "improvements": [
      "Try to include more specific details about the lighting",
      "Consider mentioning the colors you see",
      "Add more descriptive adjectives"
    ],
    "timestamp": "2024-01-01T12:00:00.000Z"
  }
}
```
