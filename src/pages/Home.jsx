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

const SPECIAL_ADDONS = [
  { id: '16', title: 'Count Files in Directory' },
  { id: '17', title: 'Reverse File Content' },
];

const Home = () => {
  return (
    <div className="space-y-4 animate-in fade-in duration-[400ms] pb-24">
      <section className="text-center py-16">
        <h2 className="text-[28px] sm:text-[32px] font-normal text-white tracking-[0.2em] uppercase leading-tight">
          System Programming
        </h2>
      </section>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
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

      <section className="pt-20">
        <h3 className="text-[14px] font-medium text-[#7a7a7a] mb-10 tracking-[0.1em] uppercase text-center md:text-left">
          Special Add-ons
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {SPECIAL_ADDONS.map((exp, index) => (
            <ExperimentCard
              key={exp.id}
              id={exp.id}
              index={"Bonus"}
              title={exp.title}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
