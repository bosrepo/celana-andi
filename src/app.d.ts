/// <reference types="svelte" />

declare module "*.svelte" {
	import type { Component } from "svelte";
	const component: Component<Record<string, any>, Record<string, any>, any>;
	export default component;
}

declare namespace App {
	interface Locals {
		db: import("./features/drizzle").Database;
		requestTime: number;
	}
}
// >>> bosia:rbac:locals
declare namespace App {
	interface Locals {
		user?: import("./features/auth").SessionUser | null;
		can: (resource: string, action: string, scope?: string) => Promise<boolean>;
	}
}
// <<< bosia:rbac:locals
