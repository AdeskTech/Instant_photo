# Development Guidelines

## Code Style & Standards

### JavaScript/TypeScript
```javascript
// Use semicolons
const message = 'Hello';

// Use single quotes for strings
const name = 'John';

// Use const by default, let for reassignment
const PI = 3.14;
let counter = 0;

// Use arrow functions for callbacks
arr.map((item) => item * 2);

// Use template literals for strings
const greeting = `Hello, ${name}!`;
```

### Naming Conventions
- **Variables/Functions**: camelCase
- **Classes/Components**: PascalCase
- **Constants**: UPPER_SNAKE_CASE
- **Files**: kebab-case (components), camelCase (utilities)

### Comments
```javascript
// Use for single-line comments
// explaining non-obvious logic

/**
 * Use JSDoc format for functions
 * @param {string} name - User's name
 * @returns {string} Greeting message
 */
function greet(name) {
  return `Hello, ${name}!`;
}
```

## Git Workflow

### Branch Naming
```
feature/description     # New features
fix/description        # Bug fixes
docs/description       # Documentation
refactor/description   # Code refactoring
test/description       # Tests
```

### Commit Messages
```
# Good commit message structure
TYPE: Short description (50 chars max)

Longer explanation (72 chars max line length)
- Explain what changed
- Explain why it changed
- Reference issue numbers

# Types
feat: New feature
fix: Bug fix
docs: Documentation
style: Code style changes
refactor: Code refactoring
test: Test additions/updates
chore: Build/dependency changes
```

### Example Workflow
```bash
# Create feature branch
git checkout -b feature/qr-code-analytics

# Make changes and commit
git add .
git commit -m "feat: Add QR code analytics dashboard"

# Push to remote
git push origin feature/qr-code-analytics

# Create Pull Request on GitHub
# Request review from team members
# Merge when approved
```

## Frontend Development

### React Component Structure
```jsx
// 1. Imports
import { useState, useEffect } from 'react';
import styles from './Component.module.css';

// 2. Component Definition
export default function Component({ prop1, prop2 }) {
  // 3. Hooks
  const [state, setState] = useState(null);
  const { data } = useCustomHook();

  // 4. Effects
  useEffect(() => {
    // Setup
    return () => {
      // Cleanup
    };
  }, [dependencies]);

  // 5. Handlers
  const handleClick = () => {
    setState(prev => prev + 1);
  };

  // 6. Render
  return (
    <div className={styles.container}>
      <button onClick={handleClick}>Click me</button>
    </div>
  );
}
```

### State Management with Zustand
```javascript
import { create } from 'zustand';

export const useStore = create((set) => ({
  // State
  count: 0,

  // Methods
  increment: (amount) => set((state) => ({
    count: state.count + amount
  })),

  // Async actions
  fetchData: async (id) => {
    try {
      const data = await fetch(`/api/data/${id}`);
      set({ data });
    } catch (error) {
      set({ error: error.message });
    }
  }
}));
```

### Using Hooks
```javascript
// Always use hooks consistently
import { useStore } from '@/store';

function MyComponent() {
  const { count, increment } = useStore();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => increment(1)}>
        Increment
      </button>
    </div>
  );
}
```

### Props Validation
```javascript
// Use prop types or TypeScript
// For Next.js with TS:
interface ButtonProps {
  text: string;
  onClick: () => void;
  disabled?: boolean;
}

export default function Button({
  text,
  onClick,
  disabled = false
}: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {text}
    </button>
  );
}
```

### Styling
```jsx
// Use Tailwind CSS classes
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow">
  <h1 className="text-2xl font-bold text-gray-900">Title</h1>
</div>

// Use CSS modules for component-specific styles
import styles from './Component.module.css';
<div className={styles.container}></div>

// Use Tailwind utility classes
<input className="input-field" />  // Custom defined in globals.css
```

## Backend Development

### Express Route Structure
```javascript
const express = require('express');
const router = express.Router();
const { auth, isPhotographer } = require('../middleware/auth');
const controller = require('../controllers/eventController');

// GET: List all
router.get('/', auth, controller.list);

// POST: Create
router.post('/', auth, isPhotographer, controller.create);

// GET: Single item
router.get('/:id', auth, controller.getSingle);

// PUT: Update
router.put('/:id', auth, isPhotographer, controller.update);

// DELETE: Delete
router.delete('/:id', auth, isPhotographer, controller.delete);

module.exports = router;
```

### Controller Pattern
```javascript
// controllers/eventController.js
const Event = require('../models/Event');

exports.list = async (req, res) => {
  try {
    const events = await Event.find({ photographerId: req.user.id });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    // Validate input
    if (!req.body.name) {
      return res.status(400).json({ error: 'Name required' });
    }

    // Create document
    const event = new Event({
      ...req.body,
      photographerId: req.user.id
    });

    await event.save();
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Similar patterns for getSingle, update, delete
```

### Middleware Pattern
```javascript
// middleware/auth.js
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ error: 'No token' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

module.exports = auth;
```

### Error Handling
```javascript
// Wrap async handlers
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

router.get('/', asyncHandler(async (req, res) => {
  const data = await Model.find();
  res.json(data);
}));

// Global error handler (in server.js)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});
```

## Testing

### Frontend Testing
```javascript
// __tests__/Component.test.js
import { render, screen } from '@testing-library/react';
import Component from '../Component';

describe('Component', () => {
  it('renders without crashing', () => {
    render(<Component />);
    expect(screen.getByText('Expected text')).toBeInTheDocument();
  });

  it('handles click correctly', () => {
    render(<Component />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    // Assert results
  });
});
```

### Backend Testing
```javascript
// __tests__/routes.test.js
const request = require('supertest');
const app = require('../server');

describe('GET /api/events', () => {
  it('returns 200 with valid token', async () => {
    const response = await request(app)
      .get('/api/events')
      .set('Authorization', 'Bearer ' + token);

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});
```

## Performance Best Practices

### Frontend
- Use `React.memo` for expensive components
- Optimize images with lazy loading
- Code splitting with dynamic imports
- Minimize bundle size
- Cache API responses

### Backend
- Create database indexes
- Use projection in queries
- Pagination for large datasets
- Caching with Redis
- Connection pooling

## Security Best Practices

### Frontend
- Never store sensitive data in localStorage
- Validate input before sending
- Use HTTPS only
- Implement CSRF protection
- Sanitize HTML content

### Backend
- Hash passwords with bcrypt
- Validate all inputs
- Use environment variables for secrets
- Implement rate limiting
- Use HTTPS
- Set secure headers (Helmet.js)

### Database
- Use parameterized queries (Mongoose does this)
- Implement access control
- Encrypt sensitive data
- Regular backups
- Monitor for unusual activity

## Deployment Checklist

Before pushing to production:

- [ ] All tests passing
- [ ] No console errors/warnings
- [ ] Environment variables configured
- [ ] Database migrations completed
- [ ] API documented
- [ ] Security audit done
- [ ] Performance tested
- [ ] Error handling verified
- [ ] Logging implemented
- [ ] Backup system ready

## Code Review Checklist

When reviewing code:

- [ ] Follows code style guidelines
- [ ] Has appropriate comments
- [ ] Error handling is present
- [ ] Tests are included
- [ ] No security vulnerabilities
- [ ] Performance is acceptable
- [ ] Documentation is updated
- [ ] No debug code left in

## Resources

### Documentation
- [Node.js Docs](https://nodejs.org/docs)
- [Express Docs](https://expressjs.com)
- [Next.js Docs](https://nextjs.org/docs)
- [MongoDB Docs](https://docs.mongodb.com)
- [Mongoose Docs](https://mongoosejs.com)

### Learning
- [JavaScript.info](https://javascript.info)
- [React Docs](https://react.dev)
- [Web.dev](https://web.dev)

### Tools
- [VS Code](https://code.visualstudio.com/)
- [Postman](https://www.postman.com/) - API testing
- [MongoDB Compass](https://www.mongodb.com/products/compass) - DB GUI
- [GitHub Desktop](https://desktop.github.com/) - Git GUI

## Getting Help

1. Check documentation first
2. Search GitHub issues
3. Ask in team chat
4. Create detailed GitHub issue with:
   - Description
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Environment details

## Contributing Workflow

1. Fork repository
2. Create feature branch
3. Make changes
4. Write/update tests
5. Commit with good messages
6. Push to GitHub
7. Create Pull Request
8. Respond to review comments
9. Merge when approved
