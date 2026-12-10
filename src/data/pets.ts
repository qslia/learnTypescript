export type Pet = {
	id: number
	name: string,
	species: string,
	bread: string,
	age: number
	adopted: boolean,
	intakeDate: Date,
	adoptionDate?: Date,
	medicalRecord: {
		vaccinations: string[],
		weightKg: number,
		microchipId: null | string
	}
	photo: string
}

export const pets: Pet[] = [
	{
		id: 1,
		name: "Rubiik",
		species: "Cat",
		bread: "British Shorthair",
		age: 3,
		adopted: true,
		intakeDate: new Date("2023-03-15"),
		adoptionDate: new Date("2023-09-20"),
		medicalRecord: {
			vaccinations: ["FVRCP", "Rabies"],
			weightKg: 4.6,
			microchipId: "985112004567890"
		},
		photo: "/images/rubiik.jpg"
	},
	{
		id: 2,
		name: "Pickle",
		species: "Dog",
		bread: "Beagle",
		age: 5,
		adopted: false,
		intakeDate: new Date("2024-01-08"),
		medicalRecord: {
			vaccinations: ["DHPP", "Rabies", "Bordetella"],
			weightKg: 11.2,
			microchipId: null
		},
		photo: "/images/pickle.jpg"
	}
]
