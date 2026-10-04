import React from 'react'
import Signup from './Components/Signup'
import Login from './Components/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ViewLivestock from './OwnerComponents/ViewLivestock'
import MyRequest from './OwnerComponents/MyRequest'
import OwnerViewFeed from './OwnerComponents/OwnerViewFeed'
import LivestockForm from './OwnerComponents/LivestockForm'
import AddFeed from './SupplierComponents/AddFeed'
import ViewRequest from './SupplierComponents/ViewRequest'
import ViewFeed from './SupplierComponents/ViewFeed'
import Error from './Components/ErrorPage'
import PrivateRoute from './Components/PrivateRoute'
import Home from './Components/HomePage'
import ForgotPassword from './Components/ForgotPassword'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function App() {
  return (
    <div>
      <ToastContainer />
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Signup />} />
          <Route path='/login' element={<Login />} />
          <Route path='/error' element={<Error />} />
          <Route path='/forgotPassword' element={<ForgotPassword />} />
          
          <Route element={<PrivateRoute allowedRoles={['Owner', 'Supplier']} />}> 
            <Route path='/home' element={<Home />} />
          </Route>

          <Route element={<PrivateRoute allowedRoles={['Owner']} />}>
            <Route path='/owner/viewlivestock' element={<ViewLivestock />} />
            <Route path='/owner/myrequest' element={<MyRequest />} />
            <Route path='/owner/viewfeed' element={<OwnerViewFeed />} />
            <Route path='/owner/livestockform' element={<LivestockForm />} />
            <Route path='/owner/livestockform/:id' element={<LivestockForm />} />
          </Route>

          <Route element={<PrivateRoute allowedRoles={['Supplier']} />}>
            <Route path='/supplier/addfeed' element={<AddFeed />} />
            <Route path='/supplier/addfeed/:id' element={<AddFeed />} />
            <Route path='/supplier/viewrequest' element={<ViewRequest />} />
            <Route path='/supplier/viewfeed' element={<ViewFeed />} />
          </Route>
          <Route path="*" element={<Error />} /> 

        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App