// lib/appwrite.js (recommended location)
import "react-native-url-polyfill/auto"
import { Client, Account, Avatars,Databases} from "appwrite"

export const client = new Client()
  .setEndpoint("https://cloud.appwrite.io/v1") // REQUIRED
  .setProject("6979c66c00386a2c79c3")

export const account = new Account(client)
export const avatars = new Avatars(client)
export const databases = new Databases(client)
