import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [timerTime, setTimerTime] = useState(0);
  const [timerInput, setTimerInput] = useState('');
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [stopwatchTime, setStopwatchTime] = useState(0);
  const [isStopwatchRunning, setIsStopwatchRunning] = useState(false);
  const [activeTab, setActiveTab] = useState('clock');
  const timerFinishedAlertedRef = useRef(false);

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Timer countdown
  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timerTime > 0) {
      interval = setInterval(() => {
        setTimerTime(time => {
          const newTime = time - 1;
          if (newTime <= 0) {
            setIsTimerRunning(false);
            if (!timerFinishedAlertedRef.current) {
              timerFinishedAlertedRef.current = true;
              setTimeout(() => alert('Timer finished!'), 100);
            }
            return 0;
          }
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerTime]);

  // Stopwatch
  useEffect(() => {
    let interval = null;
    if (isStopwatchRunning) {
      interval = setInterval(() => {
        setStopwatchTime(time => time + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isStopwatchRunning]);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatSeconds = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = () => {
    const minutes = parseInt(timerInput);
    if (minutes > 0) {
      timerFinishedAlertedRef.current = false;
      setTimerTime(minutes * 60);
      setIsTimerRunning(true);
      setTimerInput('');
    }
  };

  const stopTimer = () => {
    setIsTimerRunning(false);
    timerFinishedAlertedRef.current = false;
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerTime(0);
    timerFinishedAlertedRef.current = false;
  };

  const startStopwatch = () => {
    setIsStopwatchRunning(true);
  };

  const stopStopwatch = () => {
    setIsStopwatchRunning(false);
  };

  const resetStopwatch = () => {
    setIsStopwatchRunning(false);
    setStopwatchTime(0);
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Digital Clock App</h1>
        
        <div className="tabs">
          <button 
            className={activeTab === 'clock' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('clock')}
          >
            Clock
          </button>
          <button 
            className={activeTab === 'timer' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('timer')}
          >
            Timer
          </button>
          <button 
            className={activeTab === 'stopwatch' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('stopwatch')}
          >
            Stopwatch
          </button>
        </div>

        {activeTab === 'clock' && (
          <div className="clock-section">
            <div className="digital-display">
              {formatTime(currentTime)}
            </div>
            <div className="date-display">
              {currentTime.toLocaleDateString('en-US', { 
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        )}

        {activeTab === 'timer' && (
          <div className="timer-section">
            <div className="digital-display">
              {formatSeconds(timerTime)}
            </div>
            <div className="controls">
              <input
                type="number"
                placeholder="Minutes"
                value={timerInput}
                onChange={(e) => setTimerInput(e.target.value)}
                className="time-input"
                min="1"
                max="999"
              />
              <div className="buttons">
                <button onClick={startTimer} disabled={isTimerRunning}>
                  Start
                </button>
                <button onClick={stopTimer} disabled={!isTimerRunning}>
                  Stop
                </button>
                <button onClick={resetTimer}>
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'stopwatch' && (
          <div className="stopwatch-section">
            <div className="digital-display">
              {formatSeconds(stopwatchTime)}
            </div>
            <div className="buttons">
              <button onClick={startStopwatch} disabled={isStopwatchRunning}>
                Start
              </button>
              <button onClick={stopStopwatch} disabled={!isStopwatchRunning}>
                Stop
              </button>
              <button onClick={resetStopwatch}>
                Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
