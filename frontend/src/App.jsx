import AddNote from "./components/AddNote"
import Nav from "./components/Nav"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Notes from "./components/Notes"
import UpdateNote from "./components/UpdateNote"
import NoteDetails from "./components/NoteDetails"

const App = () => {
  return (
    <BrowserRouter>
    <div>
      <Nav/>
      <Routes>
      <Route element={<Notes />} path="/" />
      <Route element={<AddNote/>} path="/create" />
      <Route element={<UpdateNote/>} path="/update/:id" />
      <Route element={<NoteDetails/>} path="/details/:id" />
      </Routes>
    </div>
    </BrowserRouter>
  )
}

export default App
