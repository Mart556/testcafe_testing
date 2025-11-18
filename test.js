import { Selector, fixture, test } from "testcafe";

fixture("Swag Labs").page("https://www.saucedemo.com/");

test("Log in", async (t) => {
	await t.expect(Selector("#login-button").exists).ok();

	await t
		.typeText("#user-name", "standard_user")
		.typeText("#password", "secret_sauce")
		.click("#login-button");

	await t.expect(Selector("body").exists).ok();

	console.log("Login test completed successfully.");
});

test("Add to cart", async (t) => {
	await t
		.typeText("#user-name", "standard_user")
		.typeText("#password", "secret_sauce")
		.click("#login-button");

	await t.click(
		Selector(".inventory_item")
			.withText("Sauce Labs Backpack")
			.find("button")
			.withText("Add to cart")
	);

	await t.expect(Selector(".shopping_cart_badge").innerText).eql("1");

	console.log("Add to cart test completed successfully.");
});

test("Checkout", async (t) => {
	await t
		.typeText("#user-name", "standard_user")
		.typeText("#password", "secret_sauce")
		.click("#login-button");
	await t
		.click(
			Selector(".inventory_item")
				.withText("Sauce Labs Backpack")
				.find("button")
				.withText("Add to cart")
		)
		.click(".shopping_cart_link")
		.click("#checkout")
		.typeText("#first-name", "John")
		.typeText("#last-name", "Doe")
		.typeText("#postal-code", "12345")
		.click("#continue")
		.click("#finish");

	await t
		.expect(Selector(".complete-header").innerText)
		.eql("Thank you for your order!");

	console.log("Checkout test completed successfully.");
});
