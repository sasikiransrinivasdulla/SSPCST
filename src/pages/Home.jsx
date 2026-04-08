import React from 'react';
import ExperimentCard from '../components/ExperimentCard';

const PLACEHOLDER_EXPERIMENTS = [
  { id: '1', title: 'Command Reference' },
  { id: '2', title: 'Copy Multiple Files to Directory' },
  { id: '3', title: 'Count Lines and Words in File' },
  { id: '4', title: 'List Files in Directory' },
  { id: '5', title: 'Shell Calculator' },
  { id: '6', title: 'Count Blanks in File' },
  { id: '7', title: 'Simulation of OS Commands' },
  { id: '8', title: 'File Information using stat' },
  { id: '9', title: 'Directory APIs Demo' },
  { id: '10', title: 'Command Pipe (ls | wc -l)' },
  { id: '11', title: 'Two-Way Communication' },
  { id: '12', title: 'Process Creation using fork()' },
  { id: '13', title: 'Zombie Process' },
  { id: '14', title: 'Orphan Process' },
  { id: '15', title: 'Real-Time Clock' },
];

const Home = () => {
  return (
    <div className="space-y-16 animate-in fade-in duration-500 pb-20">
      <section className="text-center py-20">
        <h2 className="text-3xl sm:text-4xl font-light text-white tracking-[0.2em] uppercase mb-3">
          System Programming
        </h2>
        <p className="text-[#888888] tracking-[0.3em] uppercase text-xs">
          Lab Assist
        </p>
      </section>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PLACEHOLDER_EXPERIMENTS.map((exp, index) => (
            <ExperimentCard
              key={exp.id}
              id={exp.id}
              index={index + 1}
              title={exp.title}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
