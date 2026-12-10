import express from 'express'
// 仅类型导入：编译后整行被擦除，不留下任何代码
import type { Express, Request, Response } from 'express'
import { pets } from './data/pets'
import type { Pet } from './data/pets'
import cors from 'cors'

const PORT = 8000

const app: Express = express()

app.use(cors())
type PetQueryParams = {
	species?: string,
	adopted?: 'true' | 'false'
}
app.get('/', (
	req: Request<{}, unknown, {}, PetQueryParams>,
	res: Response<Pet[]>
): void => {
	const { species, adopted} = req.query
	let filteredPets: Pet[] = pets

	if (species) {
		filteredPets = filteredPets.filter((pet: Pet): boolean => {
			return pet.species.toLowerCase() == species.toLowerCase()
		})
	}
	if (adopted) {
		filteredPets = filteredPets.filter((pet: Pet): boolean => {
			return pet.adopted == JSON.parse(adopted)
		})
	}
	res.json(filteredPets)
})
app.get('/:id',
	(
		req: Request<{ id: string }>,
		res: Response): void => {
		const { id } = req.params
		const pet: Pet | undefined = pets.find((pet: Pet): boolean => pet.id.toString() == id)

		if (pet) {
			res.json(pet)
		} else {
			res.status(404).json({ message: "No pet with that ID" })
		}
	})

app.use((req: Request, res: Response<{ message: string }>): void => {
	res.status(404).json({ message: "No endpoint found" })
})

app.listen(PORT, (): void => {
	console.log("Listening on port: ", PORT)
})
