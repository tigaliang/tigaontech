export default function ProjectsPage() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Tiga's Projects
      </h1>
      <div className="space-y-8">
        {/* Current Projects */}
        <div>
          <h2 className="mb-4 text-xl font-semibold">AI & Education Tools</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-semibold">
                <a 
                  href="https://animg.app" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
                >
                  AnimG
                </a>
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Generate awesome mathematical animations with simple descriptions. AnimG uses AI to create beautiful mathematical visualizations and animations from natural language descriptions, making complex mathematical concepts accessible and engaging.
              </p>
              <div className="mt-2">
                <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded mr-2">AI</span>
                <span className="inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs px-2 py-1 rounded mr-2">Mathematics</span>
                <span className="inline-block bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs px-2 py-1 rounded mr-2">Animation</span>
                <span className="inline-block bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 text-xs px-2 py-1 rounded">Manim</span>
              </div>
            </div>
            
            <div className="border-l-4 border-red-500 pl-4">
              <h3 className="font-semibold">
                <a 
                  href="https://animx.app" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 underline"
                >
                  AnimX
                </a>
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Bring concepts to life with interactive visualizations for your classroom. AnimX creates dynamic, interactive educational content that helps teachers explain complex concepts through engaging visualizations and animations.
              </p>
              <div className="mt-2">
                <span className="inline-block bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 text-xs px-2 py-1 rounded mr-2">AI</span>
                <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded mr-2">Education</span>
                <span className="inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs px-2 py-1 rounded mr-2">Visualization</span>
                <span className="inline-block bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs px-2 py-1 rounded">Interactive Learning</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
