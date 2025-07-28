import { t } from "elysia";

export const authLoginModel = t.Object({
	name: t.Optional(
		t.String({
			minLength: 4,
		}),
	),
	email: t.String({
		format: "email",
	}),
	password: t.String({
		minLength: 8,
	}),
});

export type TAuthLogin = typeof authLoginModel.static;

export const authRegisterModel = t.Union([
	authLoginModel,
	t.Object({
		name: t.String({
			minLength: 4,
		}),
	}),
]);

export type TAuthRegister = typeof authRegisterModel.static;
