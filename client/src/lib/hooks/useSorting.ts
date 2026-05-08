import { InitialSortingStateType } from "../../types/common";
import { useState } from "react";

const initialSortingState: InitialSortingStateType = {
  sortColumn: "",
  sortOrder: "",
};

const useSorting = (): [
  InitialSortingStateType,
  (state: InitialSortingStateType) => void,
  (column: string) => void,
  () => void
] => {
  const [sorting, setSorting] = useState<InitialSortingStateType>(initialSortingState);


  const sortingChangeHandler = ({ sortColumn, sortOrder }: InitialSortingStateType) => {
    setSorting({ sortColumn, sortOrder });
  };

  
  const toggleSort = (column: string) => {
    setSorting(prev => {
      if (prev.sortColumn !== column) {
       
        return { sortColumn: column, sortOrder: "Asc" };
      } else {
      
        let nextOrder: "Asc" | "Desc" | "" = "Asc";
        
        if (prev.sortOrder === "Asc") {
          nextOrder = "Desc";
        } else if (prev.sortOrder === "Desc") {
          nextOrder = "";
        } else {
          nextOrder = "Asc";
        }
        
        return { 
          sortColumn: nextOrder === "" ? "" : column, 
          sortOrder: nextOrder 
        };
      }
    });
  };

  
  const clearSort = () => {
    setSorting(initialSortingState);
  };

  return [sorting, sortingChangeHandler, toggleSort, clearSort];
};

export default useSorting;