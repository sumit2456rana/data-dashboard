import IntensityChart from "./IntensityChart";
import RadarChart from "./RadarChart";
import RelevanceChart from "./RelevanceChart";
import YearChart from "./YearChart";

const ChartPanel = ({ data }) => {

  return (
    <>
        <IntensityChart data = {data} />
        <RelevanceChart data={data} />
        <YearChart data={data} />
        <RadarChart data={data} />
    </>
  );
};

export default ChartPanel;
