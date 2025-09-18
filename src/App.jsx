import React from 'react'
import InsightCard from './InsightCard'
import './App.css'

function App() {
  const handleAccept = () => {
    console.log('Accept clicked');
  };

  const handleEdit = () => {
    console.log('Edit clicked');
  };

  const handleDismiss = () => {
    console.log('Dismiss clicked');
  };

  return (
    <div className="App">
      <div className="min-h-screen bg-gray-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center font-sf-pro">
            Insight Card Component
          </h1>
          <div className="flex justify-center">
            <InsightCard
              title="Update Next Step"
              content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla eget nisi velit. Ut auctor interdum ipsum, in euismod purus sagittis non. Donec eget felis libero. Integer et ante quis odio sollicitudin cursus non sit amet nunc. Suspendisse euismod sapien eu purus."
              rationale="Laura H expressed interest in seeing successful implementations. Send a curated set of case studies and a thank-you message for her time."
              date="11/30/2024"
              onAccept={handleAccept}
              onEdit={handleEdit}
              onDismiss={handleDismiss}
            />
          </div>
          
          <div className="mt-12 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 font-sf-pro">Component Usage</h2>
            <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto text-sm">
{`import InsightCard from './InsightCard'

<InsightCard
  title="Update Next Step"
  content="Your insight content here..."
  rationale="Explanation of the reasoning..."
  date="11/30/2024"
  onAccept={() => console.log('Accept')}
  onEdit={() => console.log('Edit')}
  onDismiss={() => console.log('Dismiss')}
/>`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
