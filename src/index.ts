import { sign } from "./jwt/sign";
import { verify } from "./jwt/verify";

const secret = '#lud'
const token = sign({
  exp: Date.now() + (24 * 60 * 60 * 1000),
  data: {
    sub: '@jessycanoronhaa'
  },
  secret
})
const decoded = verify({
  token,
  secret: secret
})

console.log(decoded)
