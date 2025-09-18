# Insight Card Component

A React component implementation of the Agentforce Insight Card from Figma design.

## Overview

This component displays insights from Agentforce with:
- Header showing Agentforce branding and date
- Expandable title section with chevron
- Main content area with suggestion text
- Rationale section explaining the reasoning
- Interactive footer with action buttons (Accept, Edit, Dismiss)
- Sources section with navigation

## Features

- ✅ Pixel-perfect implementation from Figma design
- ✅ Responsive and accessible
- ✅ Customizable props for content
- ✅ Interactive buttons with callback handlers
- ✅ Uses Tailwind CSS for styling
- ✅ SF Pro font family matching the design

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the component.

## Usage

```jsx
import InsightCard from './src/InsightCard'

function App() {
  return (
    <InsightCard
      title="Update Next Step"
      content="Your insight content here..."
      rationale="Explanation of the reasoning..."
      date="11/30/2024"
      onAccept={() => console.log('Accept clicked')}
      onEdit={() => console.log('Edit clicked')}
      onDismiss={() => console.log('Dismiss clicked')}
    />
  )
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | string | "Update Next Step" | The main title of the insight |
| `content` | string | Lorem ipsum... | The main content text |
| `rationale` | string | Default rationale... | The reasoning explanation |
| `date` | string | "11/30/2024" | The date to display |
| `onAccept` | function | () => {} | Callback for Accept button |
| `onEdit` | function | () => {} | Callback for Edit button |
| `onDismiss` | function | () => {} | Callback for Dismiss button |

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- SF Pro Font Family

## Design

This component was generated from a Figma design and maintains pixel-perfect accuracy to the original design specifications.

## Build

```bash
npm run build
```

## License

MIT
