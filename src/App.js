import React, { useState, useEffect } from 'react';
import './App.css';
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import axios from './utils/axios';
import { setAppLoading, setLoadingDialog } from './store';
import LoadingDialog from './components/LoadingDialog';
import FullLoading from './components/FullLoading';
import { AppTheme } from './layouts/Containers';
import RedirectTo from './components/RedirectTo';

function ControlPanel() {
  const [actions, setActions] = useState([]);
  const [taskId, setTaskId] = useState('task1');
  const isLoadingDialog = useSelector(state => state.isLoadingDialog);
  const dispatch = useDispatch();

  const record = () => {
    dispatch(setLoadingDialog(true));
    axios.post(`http://127.0.0.1:8000/record/${taskId}`)
      .then(res => {
        dispatch(setLoadingDialog(false));
        console.log(res.data);
      })
      .catch(err => {
        dispatch(setLoadingDialog(false));
        console.error(err);
      });
  };

  const stop = () => {
    dispatch(setLoadingDialog(true));
    axios.post('http://127.0.0.1:8000/stop')
      .then(res => {
        dispatch(setLoadingDialog(false));
        console.log(res.data);
      })
      .catch(err => {
        dispatch(setLoadingDialog(false));
        console.error(err);
      });
  };

  const replay = () => {
    dispatch(setLoadingDialog(true));
    axios.post(`http://127.0.0.1:8000/replay/${taskId}`)
      .then(res => {
        dispatch(setLoadingDialog(false));
        console.log(res.data);
      })
      .catch(err => {
        dispatch(setLoadingDialog(false));
        console.error(err);
      });
  };

  const deleteTask = () => {
    dispatch(setLoadingDialog(true));
    axios.delete(`http://127.0.0.1:8000/tasks/${taskId}`)
      .then(res => {
        dispatch(setLoadingDialog(false));
        console.log(res.data);
      })
      .catch(err => {
        dispatch(setLoadingDialog(false));
        console.error(err);
      });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      axios.get('http://127.0.0.1:8000/actions')
        .then(res => setActions(res.data))
        .catch(err => console.error(err));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 bg-gray-800 text-white min-h-screen">
      <h1 className="text-2xl mb-4">NeuralAgent Control Panel</h1>
      <input
        type="text"
        value={taskId}
        onChange={(e) => setTaskId(e.target.value)}
        className="p-2 mb-4 bg-gray-700 rounded"
        placeholder="Task ID"
      />
      <div className="space-x-2">
        <button className="bg-blue-500 p-2 rounded" onClick={record}>Record Task</button>
        <button className="bg-red-500 p-2 rounded" onClick={stop}>Stop</button>
        <button className="bg-green-500 p-2 rounded" onClick={replay}>Replay Task</button>
        <button className="bg-red-600 p-2 rounded" onClick={deleteTask}>Delete Task</button>
      </div>
      <div className="mt-4">
        <h2 className="text-xl">Live Actions</h2>
        <ul>{actions.map((a, i) => <li key={i}>{a.type}: {a.details}</li>)}</ul>
      </div>
      {isLoadingDialog && <LoadingDialog />}
    </div>
  );
}

function App() {
  const isAppLoading = useSelector(state => state.isAppLoading);
  const isFullLoading = useSelector(state => state.isFullLoading);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setAppLoading(false)); // Initial load
  }, [dispatch]);

  return (
    <>
      {isFullLoading && <FullLoading />}
      {isAppLoading ? <FullLoading /> : (
        <Router>
          <AppTheme>
            <Routes>
              <Route path="/" element={<ControlPanel />} />
              <Route path="*" element={<RedirectTo linkType="router" to="/" redirectType="replace" />} />
            </Routes>
          </AppTheme>
        </Router>
      )}
    </>
  );
}

export default App;