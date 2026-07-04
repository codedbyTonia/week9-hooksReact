import { useState, useEffect, useRef } from 'react';

// This component shows two uses of useRef:
// 1. inputRef -> points to the real input DOM element so we can auto-focus it
// 2. renderCount -> just a number that keeps counting renders,
//    without causing extra renders itself (unlike useState would)
function SearchBox() {
  const [searchText, setSearchText] = useState('');
  const inputRef = useRef(null);
  const renderCount = useRef(0);

  // increment on every render, directly in the component body
  renderCount.current = renderCount.current + 1;

  useEffect(() => {
    // focus the input as soon as the component mounts
    inputRef.current.focus();
  }, []);

  function handleChange(e) {
    setSearchText(e.target.value);
  }

  return (
    <div className="box">
      <h2>Search Box</h2>
      <input
        ref={inputRef}
        type="text"
        value={searchText}
        onChange={handleChange}
        placeholder="Start typing..."
      />
      <p>You typed: {searchText}</p>
      <p>Component has rendered {renderCount.current} times</p>
    </div>
  );
}

export default SearchBox;
