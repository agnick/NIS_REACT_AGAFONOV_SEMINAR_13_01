import React from 'react';
import './App.css';
import UnreadMessages from './components/UnreadMessages';

function App() {
    return (
        <div className="App">
            <header className="App-header">
                <UnreadMessages/>
            </header>
        </div>
    );
}

export default App;
