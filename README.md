# 11+ Exam Question Generator

A free, comprehensive practice question generator for 11+ entrance exams with exam board-specific questions.

## 🎯 Features

### **3-Step User Journey**
1. **Choose Exam Board** - Three large, clear buttons for GL Assessment, CEM, or ISEB
2. **Select Subject** - Mathematics, English, Verbal Reasoning, or Non-Verbal Reasoning
3. **Practice Questions** - Exam board-specific questions with detailed explanations

### **Exam Board Specific**
- ✅ **GL Assessment** - Most common format for grammar schools (Kent, Bucks, Birmingham)
- ✅ **CEM (Durham)** - Alternative grammar school format
- ✅ **ISEB Pre-Test** - Independent school entrance exams

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## 📦 Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start

# Or deploy to Vercel
vercel
```

## 🎨 Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **React 18** hooks

## 📁 Project Structure

```
11plus-generator/
├── app/
│   ├── page.tsx          # Main app logic & questions
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles & animations
├── public/               # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## ✏️ Adding More Questions

Edit `app/page.tsx` and add to the `questionBankByExam` object:

```typescript
GL: {
  maths: [
    {
      type: "GL Maths - Your Topic",
      question: "Your question here",
      options: ["A", "B", "C", "D", "E"],
      answer: "Correct answer",
      explanation: "Step-by-step explanation",
      examTip: "Strategy tip for this question type"
    }
  ]
}
```

## 🎓 Exam Board Information

### GL Assessment
- **Used by**: Kent, Buckinghamshire, Birmingham, Gloucestershire
- **Format**: Paper-based, multiple choice, separate subject sections
- **Timing**: ~45-50 minutes per paper

### CEM (Durham)
- **Used by**: Some grammar schools, alternative to GL
- **Format**: Mixed question papers combining subjects
- **Focus**: National Curriculum aligned, less predictable

### ISEB Pre-Test  
- **Used by**: Top independent schools
- **Format**: Computer-based adaptive testing
- **Adaptive**: Questions adjust based on performance

## 📄 License

MIT License - Free for educational use

## 🤝 Contributing

Feel free to add more questions, improve explanations, or enhance the UI!

---

**Made with ❤️ for students preparing for 11+ exams**
