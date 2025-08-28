import { useState } from 'react';

import './App.css';
import {
  Accordian,
  AccordianDetails,
  AccordianSummary,
} from './components/Accordian';

function App() {
  const [activeTab, setActiveTab] = useState(false);
  console.log('ss');
  return (
    <>
      <div className="main_component">
        <div className="accord_mn_comp">
          <Accordian>
            <AccordianSummary>Section 1</AccordianSummary>
            <AccordianDetails>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Qui
              aperiam cupiditate beatae cum tempore hic blanditiis quasi ipsam,
              labore id tenetur illum facilis eum enim repellendus voluptatem
              natus rem sed doloribus eos et eaque adipisci voluptatibus. Velit
              optio provident in, quaerat et adipisci. Facere minima doloribus
              accusantium ipsam consequatur id!
            </AccordianDetails>
          </Accordian>
          <Accordian>
            <AccordianSummary>Section 2</AccordianSummary>
            <AccordianDetails>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Qui
              aperiam cupiditate beatae cum tempore hic blanditiis quasi ipsam,
              labore id tenetur illum facilis eum enim repellendus voluptatem
              natus rem sed doloribus eos et eaque adipisci voluptatibus. Velit
              optio provident in, quaerat et adipisci. Facere minima doloribus
              accusantium ipsam consequatur id!
            </AccordianDetails>
          </Accordian>
        </div>
      </div>
    </>
  );
}

export default App;
