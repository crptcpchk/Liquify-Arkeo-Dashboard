import { createContext, useContext, useState, useEffect } from "react";

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const apiURLs = [
          "https://arkeo-api.crptcpchk.com/arkeo/services/providers",
          "https://arkeo-api.crptcpchk.com/arkeo/services/chains",
          "https://arkeo-api.crptcpchk.com/arkeo/services/network",
        ];

        const responses = await Promise.all(apiURLs.map((url) => fetch(url)));

        const jsonData = await Promise.all(
          responses.map((response) => response.json())
        );

        const fetchedData = {
          grabProviders: jsonData[0],
          numberOfServices: jsonData[1],
          grabNetworkData: jsonData[2],
        };

        setData(fetchedData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchAllData();
  }, []);

  return <DataContext.Provider value={data}>{children}</DataContext.Provider>;
};

export { DataContext };
