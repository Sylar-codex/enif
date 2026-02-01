import { experiments } from "../constants/experiments";
import Card from "./util-component/card";

function Experiment() {
  return (
    <div className="px-5 py-14 mt-10 bg-[#F6F8FC]">
      <div>
        <h2 className="text-center text-5xl font-semibold py-5">
          Experiment at Scale
        </h2>
        <p className="text-center">
          Unlock new possibilities across all teams.
        </p>
      </div>
      <div className="grid gap-10 xl:grid-cols-3 grid-cols-1 mt-10">
        {experiments.map((exp) => (
          <Card key={exp.id} title={exp.title} description={exp.description} />
        ))}
      </div>
    </div>
  );
}

export default Experiment;
