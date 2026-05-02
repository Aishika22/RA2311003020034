# Notification System Design
---
## Stage 1: API Design
### Endpoints
1. Fetch all notifications  
GET /api/notifications

2. Fetch unread notifications  
GET /api/notifications/unread

3. Mark notification as read  
PUT /api/notifications/{id}/read
### Sample Response
{
  "id": "n101",
  "category": "Placement",
  "content": "New company drive announced",
  "createdAt": "2026-05-01T10:30:00Z",
  "read": false
}
### Design Considerations
- RESTful structure
- Lightweight JSON responses
- Stateless communication
---
## Stage 2: Database Design
### Database Choice
MongoDB (NoSQL) for flexibility and scalability
### Schema
- id : string  
- userId : string  
- category : string  
- content : string  
- createdAt : datetime  
- read : boolean  
### Reason
- Handles large-scale data efficiently  
- Supports horizontal scaling  
- Flexible schema for different notification types  
---
## Stage 3: Query Optimization
### Problem
Fetching unread notifications becomes slow with large datasets
### Solution
- Index on userId, read, createdAt
### Optimized Query
SELECT * FROM notifications  
WHERE userId = ? AND read = false  
ORDER BY createdAt DESC;
---
## Stage 4: Performance Enhancement
### Improvements
- Use Redis caching  
- Apply pagination  
- Use lazy loading  
### Trade-off
Caching improves speed but increases complexity
---
## Stage 5: Bulk Notification Optimization
### Problem
Sequential processing is slow
### Solution
- Use message queue (Kafka / RabbitMQ)
- Process asynchronously
### Flow
1. Add request to queue  
2. Worker processes notifications  
3. Retry failed operations  
---
## Stage 6: Priority-Based Filtering
### Priority Order
Placement > Result > Event
### Logic
- Sort by priority  
- Then by timestamp  
- Return top 10  
### Code
```javascript
function filterTopNotifications(list) {
  const weight = {
    Placement: 3,
    Result: 2,
    Event: 1
  };
  return list
    .sort((a, b) => {
      if (weight[b.category] !== weight[a.category]) {
        return weight[b.category] - weight[a.category];
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    })
    .slice(0, 10);
}
Outcome:
Returns most relevant and recent notifications

Conclusion:-
The system:
Scales efficiently
Handles large data
Optimizes performance
Supports real-time notification delivery