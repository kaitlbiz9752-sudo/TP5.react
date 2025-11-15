import { useState } from 'react';
import TemperatureInput from './TemperatureInput';

function TemperatureConvertor() {
  const [celsius, setCelsius] = useState('');

  const convertirEnFahrenheit = (c) => {
    const valeur = parseFloat(c);
    if (Number.isNaN(valeur)) {
      return '';
    }
    return (valeur * 9) / 5 + 32;
  };

  const fahrenheit =
    celsius === '' ? '' : convertirEnFahrenheit(celsius).toFixed(2);

  return (
    <div>
      <p>Entrez une température en Celsius :</p>
      <TemperatureInput
        temperature={celsius}
        onTemperatureChange={setCelsius}
      />

      <p>Température correspondante en Fahrenheit :</p>
      <input
        type="text"
        value={fahrenheit}
        readOnly
        placeholder="Température °F"
      />

      <p>
        {celsius
          ? `Vous avez saisi ${celsius} °C, soit ${fahrenheit} °F`
          : 'Aucune température saisie'}
      </p>
    </div>
  );
}

export default TemperatureConvertor;
