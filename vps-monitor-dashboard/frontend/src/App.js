import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';
import './index.css';

const App = () => {
  return (
    <Router>
      <div className="flex flex-col h-screen">
        <Navbar />
        <main className="flex-grow">
          <Switch>
            <Route path="/login" component={Login} />
            <Route path="/" component={Dashboard} />
          </Switch>
        </main>
      </div>
    </Router>
  );
};

export default App;