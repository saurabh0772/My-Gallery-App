import { useState, useCallback } from 'react'
import Gallery from './components/Gallery'

function App() {
  const [search, setSearch] = useState("")

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value)
  }, [])

  return (
    <div className="min-h-screen px-4">

      <h1 className="text-center my-8 text-3xl md:text-4xl font-bold">
        Photo Gallery App
      </h1>

      <div className="mx-auto w-full max-w-xl bg-white border border-gray-400 rounded-full shadow">

        <input
          type="text"
          placeholder="Search photos by Author Name"
          className="w-full py-3 px-5 rounded-full outline-none text-sm md:text-base"
          value={search}
          onChange={handleSearch}
        />

      </div>

      <Gallery search={search} />

    </div>
  )
}

export default App