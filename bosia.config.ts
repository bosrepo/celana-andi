import { defineConfig } from "bosia";
import { inspector } from "bosia/plugins/inspector";

export default defineConfig({
	plugins: [
		inspector({
			aiEndpoint: "http://lvh.me:9000/api/inspect/8a6331a2-9cef-4d58-a76e-0e9d7d21fd37?t=e454187c-7267-4922-a031-cb9ca2ab7259",
		}),
	],
});
