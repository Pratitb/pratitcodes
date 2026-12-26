import {
	CustDash,
	Crypto,
	F1Valut,
	ExpTrack,
	ReduxPStore,
	ZBookmark,
} from './assets'
import type { ProjectsType } from './types'

export const projectTypes = [
	'react',
	'components',
	'API/Fetch',
	'zustand'
]

export const projects: ProjectsType[] = [
	{
		name: 'zustand bookmark manager',
		tech: ['react', 'zustand'],
		coverBg: ZBookmark,
		url: 'https://pratitb.github.io/zustand-bookmark-manager/',
		github: 'https://github.com/Pratitb/zustand-bookmark-manager.git'
	},
	{
		name: 'redux product store',
		tech: ['react', 'redux'],
		coverBg: ReduxPStore,
		url: 'https://pratitb.github.io/redux-product-store/',
		github: 'https://github.com/Pratitb/redux-product-store.git'
	},
	{
		name: 'zustand expense tracker',
		tech: ['react', 'zustand'],
		coverBg: ExpTrack,
		url: 'https://pratitb.github.io/expense-tracker/',
		github: 'https://github.com/Pratitb/expense-tracker.git'
	},
	{
		name: 'f1 vault',
		tech: ['react', 'API/Fetch'],
		coverBg: F1Valut,
		url: 'https://pratitb.github.io/f1-vault/',
		github: 'https://github.com/Pratitb/f1-vault.git'
	},

	{
		name: 'crypto dash',
		tech: ['react', 'API/Fetch'],
		coverBg: Crypto,
		url: 'https://pratitb.github.io/crypto-dash/',
		github: 'https://github.com/Pratitb/crypto-dash.git'
	},
	{
		name: 'customer dashboard',
		tech: ['react', 'API/Fetch',],
		coverBg: CustDash,
		url: 'https://pratitb.github.io/customer-dashboard/',
		github: 'https://github.com/Pratitb/customer-dashboard.git'
	},

]

export const platformDesc = `On the road from a Frontend Developer to a Junior Full Stack Developer (MERN).`
export const platformDescExt = `Here I show projects using React, TypeScript, Zustand, Redux, APIs.`
