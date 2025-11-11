# Contributing Guide

Thank you for your interest in contributing to the Digital Garment Branding System!

## Getting Started

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/yourusername/pkimanga.git
   cd pkimanga
   ```
3. **Follow the [SETUP.md](./SETUP.md) guide**

## Development Workflow

### 1. Create a Branch

```bash
git checkout -b feature/your-feature-name
```

Branch naming conventions:
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Adding tests

### 2. Make Your Changes

**Backend Changes:**
- Follow TypeScript best practices
- Update types in `src/types/`
- Add/update Prisma models if needed
- Update API documentation in `API.md`

**Frontend Changes:**
- Use TypeScript
- Follow existing component patterns
- Use Tailwind CSS for styling
- Ensure mobile responsiveness

### 3. Test Your Changes

```bash
# Backend
cd backend
npm run dev

# Frontend
cd frontend
npm run dev

# Database
cd backend
npx prisma studio
```

Manual testing checklist:
- [ ] Feature works as expected
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Works in Chrome, Firefox, Safari
- [ ] Authentication still works
- [ ] Database changes don't break existing data

### 4. Commit Your Changes

Use clear, descriptive commit messages:

```bash
git add .
git commit -m "feat: add bulk order discount feature"
```

Commit message format:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting
- `refactor:` - Code restructuring
- `test:` - Adding tests
- `chore:` - Maintenance

### 5. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub with:
- Clear title and description
- Screenshots (if UI changes)
- Testing steps
- Any breaking changes noted

## Code Style Guidelines

### TypeScript

```typescript
// Use explicit types
function calculatePrice(quantity: number): number {
  return quantity * basePrice;
}

// Use interfaces for objects
interface User {
  id: string;
  email: string;
  name: string;
}

// Avoid 'any', use specific types
const users: User[] = [];
```

### React Components

```tsx
// Functional components with TypeScript
export default function MyComponent() {
  const [state, setState] = useState<string>('');

  return (
    <div className="container">
      {/* Content */}
    </div>
  );
}
```

### API Routes

```typescript
// Clear, RESTful endpoints
router.get('/api/resources', getResources);
router.post('/api/resources', createResource);
router.put('/api/resources/:id', updateResource);
router.delete('/api/resources/:id', deleteResource);
```

## Database Changes

When modifying the database schema:

1. **Update Prisma schema** (`backend/prisma/schema.prisma`)
2. **Create migration**:
   ```bash
   npx prisma migrate dev --name your_migration_name
   ```
3. **Update seed file** if needed (`backend/prisma/seed.ts`)
4. **Update TypeScript types** (`backend/src/types/`)
5. **Test migration** on clean database

## Adding New Features

### Backend Feature

1. Create controller in `backend/src/controllers/`
2. Add routes in `backend/src/routes/`
3. Update middleware if needed
4. Add to main server.ts
5. Document in API.md

### Frontend Feature

1. Create component/page in appropriate folder
2. Add route to App.tsx
3. Create API service call
4. Add TypeScript types
5. Test thoroughly

## Testing

### Manual Testing

Required before submitting PR:
- [ ] Test as Customer user
- [ ] Test as Artist user  
- [ ] Test as Admin user
- [ ] Test on mobile device
- [ ] Check browser console for errors
- [ ] Verify database changes

### Automated Testing (Future)

We welcome contributions to add:
- Jest unit tests
- React Testing Library tests
- E2E tests with Cypress/Playwright

## Documentation

Update documentation when:
- Adding new features → Update README.md
- Changing API → Update API.md
- Modifying setup → Update SETUP.md
- Changing architecture → Update ARCHITECTURE.md

## What to Contribute

### High Priority
- 🐛 Bug fixes
- 📱 Mobile UX improvements
- ♿ Accessibility improvements
- 🔒 Security enhancements
- 📝 Documentation improvements

### Feature Ideas
- Advanced design tools (gradients, filters, etc.)
- Template categories and search
- Order history filtering
- Real-time notifications
- Dark mode
- Email template customization
- Inventory management
- Automated testing suite

### Nice to Have
- AI design suggestions
- Design collaboration features
- Social sharing
- Multiple languages
- Advanced analytics

## Pull Request Process

1. **Ensure code quality**
   - No TypeScript errors
   - No console warnings
   - Follows existing patterns

2. **Update documentation**
   - Code comments for complex logic
   - API docs if adding endpoints
   - README if changing setup

3. **Test thoroughly**
   - Manual testing completed
   - No breaking changes (or documented)

4. **Submit PR**
   - Clear description
   - Reference any issues
   - Add screenshots if UI change

5. **Address feedback**
   - Respond to review comments
   - Make requested changes
   - Re-test after changes

## Code Review

We review for:
- Code quality and clarity
- TypeScript usage
- Security considerations
- Performance implications
- Documentation completeness
- Test coverage

## Getting Help

- 📖 Check existing documentation
- 💬 Open an issue for questions
- 🐛 Report bugs with details
- 💡 Suggest features with use cases

## Community Guidelines

- Be respectful and constructive
- Help others learn
- Share knowledge
- Provide helpful feedback
- Welcome newcomers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Open an issue with the label `question` and we'll help you out!

Thank you for contributing! 🎉
