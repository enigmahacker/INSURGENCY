import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import SearchHospitals from './pages/SearchHospitals';
import HospitalDetails from './pages/HospitalDetails';
import Booking from './pages/Booking';
import BudgetPlanner from './pages/BudgetPlanner';
import './styles/globals.css';

const App: React.FC = () => {
  return (
    <Router>
      <div>
        <Switch>
          <Route path="/" exact component={SearchHospitals} />
          <Route path="/hospital/:id" component={HospitalDetails} />
          <Route path="/booking" component={Booking} />
          <Route path="/budget" component={BudgetPlanner} />
        </Switch>
      </div>
    </Router>
  );
};

export default App;