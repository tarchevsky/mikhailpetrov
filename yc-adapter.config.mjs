// yc-adapter.config.mjs
import yandexCloudAdapter from '@yc-next/cli'

export default yandexCloudAdapter({
	functionName: 'mikhailpetrov', // имя функции в Яндекс Облаке
	runtimeEnv: [
		// сюда можно добавить переменные окружения, которые нужны приложению в рантайме
		// например: "DATABASE_URL", "NEXT_PUBLIC_API_URL"
	],
})
