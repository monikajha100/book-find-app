import React from 'react';
import { BrowserRouter as Router,Route,Routes } from "react-router-dom";

import Home from './home/Home';

 function App  ()  {
    return (
        <div>
          <Router>
            <Routes>

                <Route element={<Home/>} path ="/home"></Route>
            </Routes>
          </Router>
            
        </div>
    );
};





export default App;
