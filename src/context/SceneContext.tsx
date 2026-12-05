import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ScenePhaseId } from '../data/deskStates';

interface SceneContextValue {
  scene: ScenePhaseId;
  setScene: (scene: ScenePhaseId) => void;
}

const SceneContext = createContext<SceneContextValue>({
  scene: 'rainyNight',
  setScene: () => {},
});

export const SceneProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [scene, setScene] = useState<ScenePhaseId>('rainyNight');

  useEffect(() => {
    document.documentElement.dataset.scene = scene;
  }, [scene]);

  return (
    <SceneContext.Provider value={{ scene, setScene }}>
      {children}
    </SceneContext.Provider>
  );
};

export const useScene = (): SceneContextValue => useContext(SceneContext);
