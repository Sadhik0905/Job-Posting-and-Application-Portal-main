import './App.css'
import CandidateComponent from './components/CandidateComponent'
import FooterComponent from './components/FooterComponent'
import HeaderComponent from './components/HeaderComponent'
import ListCandidateComponent from './components/ListCandidateComponent'
import JobListComponent from './components/JobListComponent';
import JobDetailsComponent from './components/JobDetailsComponent';
import { BrowserRouter ,Routes,Route} from 'react-router-dom'
import JobComponent from './components/JobComponent'
function App() {

  return (
    <>
    <BrowserRouter>
    <HeaderComponent></HeaderComponent>
    <Routes>

      {/* // http://localhost:3000  */}
    <Route path='/' element={ <ListCandidateComponent />}></Route>
    
       {/* // http://localhost:3000/candidates  */}
    <Route path='/candidates' element={ <ListCandidateComponent />} ></Route>

          {/* // http://localhost:3000/add-candidate */}
    <Route path='/add-candidate' element={ <CandidateComponent />} ></Route>
    
      {/* // http://localhost:3000/add-candidate/1 */}
    <Route path='/edit-candidate/:id' element={<CandidateComponent />}> </Route>
    
    //jobs 
    <Route path="/jobs" element={<JobListComponent />} />
<Route path="/add-job" element={<JobComponent />} />
<Route path="/edit-job/:id" element={<JobComponent />} />
<Route path="/jobs/:id" element={<JobDetailsComponent />} />

    
    </Routes>
    <FooterComponent></FooterComponent>
    </BrowserRouter>
    </>   
  )
}

export default App
