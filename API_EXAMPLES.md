# API Examples

## Basic usage with curl

Check if server is running:
```bash
curl http://localhost:3000/health
```

Get available images:
```bash
curl http://localhost:3000/api/analysis/images
```

Score some text:
```bash
curl -X POST http://localhost:3000/api/analysis/score \
  -H "Content-Type: application/json" \
  -d '{
    "userText": "A beautiful mountain scene with a lake",
    "imageId": "img_001"
  }'
```

Convert text to speech:
```bash
curl -X POST http://localhost:3000/api/elevenlabs/text-to-speech \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello world"}'
```

## JavaScript examples

```javascript
// Get images
const images = await fetch('http://localhost:3000/api/analysis/images')
  .then(res => res.json());

// Score text
const result = await fetch('http://localhost:3000/api/analysis/score', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    userText: "A beautiful mountain scene",
    imageId: "img_001"
  })
}).then(res => res.json());

console.log(result.data.score); // 85
```

## Python example

```python
import requests

# Get images
images = requests.get('http://localhost:3000/api/analysis/images').json()

# Score text
result = requests.post('http://localhost:3000/api/analysis/score', json={
    "userText": "A beautiful mountain scene",
    "imageId": "img_001"
}).json()

print(f"Score: {result['data']['score']}")
```

## Sample response

```json
{
  "success": true,
  "data": {
    "imageId": "img_001",
    "score": 85,
    "feedback": "Good description! You captured the main elements...",
    "improvements": [
      "Try to include more specific details about the lighting",
      "Consider mentioning the colors you see"
    ],
    "timestamp": "2024-01-01T12:00:00.000Z"
  }
}
```
