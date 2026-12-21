import {createContext,useState} from 'react';

export const InterviewContext = createContext();
export const InterviewContextProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [reports, setReports] = useState([]);
    const [report, setReport] = useState(null);
    return (
    <InterviewContext.Provider value={{loading, setLoading, reports, setReports, report, setReport}}>
        {children}
    </InterviewContext.Provider>
    )
}