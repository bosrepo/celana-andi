/**
 * Resource/action registry — mostly documentation for permission grants.
 * Format: `resource.action`. Features append their own keys via append-block.
 */
export const RESOURCES: string[] = ["users.read", "users.update"];

export type ResourceAction = string;
// >>> bosia:shop:resources
RESOURCES.push(
	"shop.product.read",
	"shop.product.create",
	"shop.product.update",
	"shop.product.delete",
	"shop.order.read",
	"shop.order.update",
	"shop.cart.read",
	"shop.cart.update",
);
// <<< bosia:shop:resources
