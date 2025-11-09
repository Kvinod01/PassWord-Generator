import React, { useState, useEffect, memo } from 'react';
import type { Checkbox } from '../../types';

// If you put the types in the same file, remove the import line above.

const CheckboxGroup = (props:Checkbox) => {
    const { options, onChange,defaultValues=[] } = props;
  // State is explicitly typed as an array of strings
  const [selectedValues, setSelectedValues] = useState<string[]>(defaultValues);
  useEffect(() => {
    if (onChange) {
      onChange(selectedValues);
    }
  }, [selectedValues, onChange]); 

  // Handler function for checkbox changes
  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const checkboxValue = event.target.value;
    const isChecked = event.target.checked;

    setSelectedValues(prevSelectedValues => {
      if (isChecked) {
        // Add the value if it was checked
        return [...prevSelectedValues, checkboxValue];
      } else {
        // Remove the value if it was unchecked
        return prevSelectedValues.filter(val => val !== checkboxValue);
      }
    });
  };

  return (
    <div className="flex flex-col space-y-2 ">
      
      {options.map((item) => (
        // Key is set to the unique value for better performance
        <div key={item.value} className="flex items-center">
          <input
            id={`checkbox-${item.value}`}
            type="checkbox"
            value={item.value}
            // Check if the current value is included in the state array
            checked={selectedValues.includes(item.value)}
            onChange={handleCheckboxChange}
            className="accent-orange-400  w-4 h-4 bg-gray-100 border-gray-300 rounded"
          />
          <label 
            htmlFor={`checkbox-${item.value}`}
            className="ml-3 sm:text-sm md:text-lg font-normal text-gray-700 cursor-pointer"
          >
            {item.label}
          </label>
        </div>
      ))}
    </div>
  );
};

export default memo(CheckboxGroup);