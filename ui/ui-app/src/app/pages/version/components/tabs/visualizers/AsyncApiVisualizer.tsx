import { FunctionComponent } from "react";
import AsyncApiComponent from "@asyncapi/react-component";
import "@asyncapi/react-component/styles/default.min.css";
import "./AsyncApiVisualizer.css";

export type AsyncApiVisualizerProps = {
    spec: any;
};


export const AsyncApiVisualizer: FunctionComponent<AsyncApiVisualizerProps> = (props: AsyncApiVisualizerProps) => {

    return (
        <div className="asyncapi-visualizer">
            <AsyncApiComponent schema={props.spec} config={{ show: { sidebar: true } }} />
        </div>
    );

};
