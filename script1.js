function calculateArea(length, width) {
      return length * width;
    }
function calculatePerimeter(length, width) {
      return 2 * (length + width);
    }
function calculateRectangle(length, width) {
      const area = calculateArea(length, width);
      const perimeter = calculatePerimeter(length, width);
      return { area, perimeter };
    }
function calculate() {
      const length = parseFloat(document.getElementById('length').value);
      const width = parseFloat(document.getElementById('width').value);

      if (isNaN(length) || isNaN(width) || length <= 0 || width <= 0) {
        alert("Please enter valid positive numbers for length and width.");
        return;
      }

      const { area, perimeter } = calculateRectangle(length, width);

      document.getElementById('area').textContent = 'Area: ' + area;
      document.getElementById('perimeter').textContent = 'Perimeter: ' + perimeter;
    }