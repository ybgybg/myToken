import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const INITIAL_SUPPLY = 1000000n * 10n**18n;
export default buildModule("MyToken", (m) => {
  const myToken = m.contract("myToken", [INITIAL_SUPPLY]);

  return { myToken };
});