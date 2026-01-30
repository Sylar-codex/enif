import { Icon } from "./icons";
import { Particles } from "./util-component/particles";
import { WaveBottom } from "./util-component/wave-bottom";
import { WaveTop } from "./util-component/wave-top";

function ToolIntegration() {
  return (
    <div className="bg-[#F3F3F3] relative py-88 mt-12 isolate overflow-hidden">
      {/* waves */}
      <WaveTop />
      <WaveBottom />

      {/* particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <Particles />
      </div>
      <div className="absolute top-40 left-24 w-24 h-24 bg-white rounded-xl flex justify-center items-center shadow-md">
        <Icon.Zoom />
      </div>
      <div className="absolute top-80 left-1/5">
        <Icon.Mailchimp />
      </div>
      <div className="absolute top-40  left-1/3 w-24 h-24 bg-white rounded-xl flex justify-center items-center shadow-md">
        <Icon.Zendesk />
      </div>
      <div className="absolute top-36 left-[47%]">
        <Icon.Evernote />
      </div>
      <div className="absolute top-80 left-1/2">
        <Icon.Slack />
      </div>
      <div className="absolute top-36 right-1/3 w-24 h-24 bg-white rounded-xl flex justify-center items-center shadow-md">
        <Icon.Google />
      </div>
      <div className="absolute top-72 right-1/4">
        <Icon.Trello />
      </div>
      <div className="absolute top-88 right-38">
        <Icon.SalesForce />
      </div>
      <div className="absolute top-38 right-24">
        <Icon.DropBox />
      </div>
      <div className="absolute top-64 right-12">
        <Icon.Shopify />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center px-6 top-24">
        <h2 className="text-4xl font-bold text-gray-900">
          Integrate Top Work Tools
        </h2>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Create smooth workflow across multiple channels to boost productivity
          and drive collaboration among teams. Enjoy real-time insights on
          workflow performance and identify bottlenecks.
        </p>
      </div>
    </div>
  );
}

export default ToolIntegration;
