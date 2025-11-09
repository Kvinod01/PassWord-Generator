import { useCallback, useState, useEffect, useRef } from 'react'
import { determinePasswordStrength, generateSecurePassword, getStrengthColor, getStrengthColorBadge } from '../password.helper';
import Checkbox from '../common/checkBox/Checkbox';
import { DEFAULT_PASSWORD_LENGTH, GENERATOR, PASSWORD_OPTIONS } from './password.constants';
import CopyIcon from '../Icons/CopyIcon';
import lock from '../../assets/lock.webp';
const Password = () => {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState<string>("");
  const [length, setLength] = useState<number>(DEFAULT_PASSWORD_LENGTH);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [isCopied, setIsCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null); // To hold the timer ID

  useEffect(() => {
    // Return a cleanup function
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, [])

  useEffect(() => {
    setStrength(determinePasswordStrength(password));
  }, [password]);
  // Function to generate the password (called by the button)
  const handleGeneratePassword = useCallback(() => {
    setPassword(generateSecurePassword(length, selectedSkills.join('')));
  }, [length, selectedSkills]); // Dependencies: length and selectedSkills

  const handleCopy = useCallback(() => {
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }

    navigator.clipboard.writeText(password);
    setIsCopied(true); // Show the tooltip

    // Set a new timer
    copyTimerRef.current = window.setTimeout(() => {
      setIsCopied(false);
      copyTimerRef.current = null;
    }, 3000); // Hide after 3 seconds
  }, [password]);

  const handleSelectionChange = useCallback((newValues: string[]) => {
    setSelectedSkills(newValues);
    setPassword(generateSecurePassword(length, newValues.join('')));
  }, [length]);

  const handlePasswordRange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newLength = parseInt(e.target.value);
    setLength(newLength);

    setPassword(generateSecurePassword(newLength, selectedSkills.join('')));
  }, [selectedSkills]); // Dependency: 'selectedSkills' is needed to generate the password correctly.

  return (
    <div className={`flex flex-col md:flex-row  items-center justify-center md:min-h-screen transition-colors duration-500 p-4`}>
      <img src={lock} alt="Lock" className="md:h-[50%] md:w-[50%] md:mb-4" />
      <div className="bg-white md:p-8 p-4 rounded-xl shadow-2xl w-full max-w-md">
        <div className='flex gap-2 items-start mb-4'>
          <span className="text-md md:text-2xl font-bold capitalize">password generator</span>
          {password &&
            <span
              className={`
                ml-1 
                inline-flex items-center 
                px-1
                md:px-2
                md:mt-2
                rounded-lg 
                text-md 
                text-white 
                font-normal 
                ${getStrengthColorBadge(strength)} 
            `}
            >
              {strength}
            </span>
          }
        </div>
        {password && <div className={`flex items-center rounded-md gap-2 py-3 px-1 border ${getStrengthColor(strength)} `}>
          <span className="md:text-lg text-xs font-mono font-normal break-all">{password}</span>
          <div className="relative inline-block">
            <CopyIcon onClick={handleCopy} />
            {isCopied && (
              <div
                className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-gray-800 text-white text-sm rounded-md shadow-lg whitespace-nowrap z-10"
                role="status"
              >
                Copied!
              </div>
            )}
          </div>
        </div>}
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="length-slider" style={{ display: 'block', marginBottom: '5px', fontWeight: 'normal' }}>
            Password Length: <span id="length-value">{length}</span>
          </label>
          <input
            type="range"
            id="length-slider"
            min="5"
            max="32"
            value={length}
            onChange={handlePasswordRange}
            style={{ width: '100%' }}
            className="accent-orange-500 bg-gray-200 rounded-lg  cursor-pointer"
          />
        </div>

        <Checkbox
          options={PASSWORD_OPTIONS}
          onChange={handleSelectionChange}
          defaultValues={[GENERATOR.UPPER, GENERATOR.LOWER, GENERATOR.NUMBERS, GENERATOR.SYMBOLS]}
        />
        <button onClick={handleGeneratePassword} className="mt-6 w-full  bg-orange-400 text-white py-2 px-4 rounded hover:bg-orange-500 transition-colors duration-300">
          Generate Password </button>
      </div>
    </div>
  )
}

export default Password