import './accordian_style.css';
import {
  createContext,
  useContext,
  useState as useStateAccordian,
} from 'react';

const AccordianContext = createContext();

export const Accordian = ({ children, isActive = false }) => {
  const [active, setActive] = useStateAccordian(isActive);

  return (
    <AccordianContext.Provider value={{ active, setActive }}>
      <div className={'accord_main'}>{children}</div>
    </AccordianContext.Provider>
  );
};
// export const AccordianList = ({ children }) => {
//   const { active } = useContext(AccordianContext);
//   return (
//     <div className={active ? '' : ''}>
//       {active ? children : null}
//     </div>
//   );
// };

export const AccordianSummary = ({ children }) => {
  const { active, setActive } = useContext(AccordianContext);
  const handleClick = () => {
    setActive(!active);
  };
  return (
    <div className={'accord_head'} onClick={handleClick}>
      <div className="accord_head_cont">{children}</div>
      <div className="accord_head_icon">
        {active ? <>&#11165; </> : <> &#11167;</>}
      </div>
    </div>
  );
};
export const AccordianDetails = ({ children }) => {
  const { active } = useContext(AccordianContext);
  return (
    <div className={active ? 'accord_details' : ''}>
      {active ? children : null}
    </div>
  );
};
