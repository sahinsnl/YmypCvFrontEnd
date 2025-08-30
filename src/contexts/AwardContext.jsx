import React, { createContext, useEffect, useState } from 'react'

const AwardContext = createContext();

const AwardContextProvider = ({children}) => {

    const [awards,setAwards] = useState([]);

    const getAwards = async() => {
        try {
            const response = await fetch("http://localhost:5296/api/Certificates")
        const data = await response.json();
        setAwards(data);
        } catch (error) {
            console.error("Sertifikalar listelenemedi...",error)
        }
    } 

    useEffect(() => {
        getAwards();
    },[])

    const awardValues = {
        awards,
        setAwards
    }

  return <AwardContext.Provider value={awardValues}>
    {children}
  </AwardContext.Provider>
}

export  {AwardContext,AwardContextProvider}