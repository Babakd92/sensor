const SIGNUP_ENDPOINT = "";
const FALLBACK_EMAIL = "dialameh.babak@gmail.com";
const SENSOR_LATITUDE = 40.743377;
const SENSOR_LONGITUDE = -84.024581;
const dashboardUpdatedAt = "2026-12-13 17:44";
const ndviImageUrl = "sentinel2_ndvi_latest.png?v=20261213174440";
const ndviAcquiredAt = "2026-12-12";
const ndviCloudPercent = 9.9;
const ndviStatusMessage = "";
const ndviStats = {"mean": 0.226, "min": 0.144, "max": 0.534, "stdDev": 0.109, "lowVegetationPct": 81.7, "moderateVegetationPct": 18.3, "highVegetationPct": 0.0, "interpretation": "Much of the valid area has low NDVI, which may indicate bare soil, stress, water, shadow, or cloud-edge effects."};
const chartHoverTargets = {
  precipChart: [],
  tempChart: []
};

const precipData = [
  {
    "date": "2026-12-06",
    "value": 0.0,
    "type": "past"
  },
  {
    "date": "2026-12-07",
    "value": 0.0,
    "type": "past"
  },
  {
    "date": "2026-12-08",
    "value": 0.0,
    "type": "past"
  },
  {
    "date": "2026-12-09",
    "value": 0.0,
    "type": "past"
  },
  {
    "date": "2026-12-10",
    "value": 0.0,
    "type": "past"
  },
  {
    "date": "2026-12-11",
    "value": 0.0,
    "type": "past"
  },
  {
    "date": "2026-12-12",
    "value": 0.0,
    "type": "past"
  },
  {
    "date": "2026-12-13",
    "value": 7.8,
    "type": "future"
  },
  {
    "date": "2026-12-14",
    "value": 30.1,
    "type": "future"
  },
  {
    "date": "2026-12-15",
    "value": 3.9,
    "type": "future"
  },
  {
    "date": "2026-12-16",
    "value": 0.0,
    "type": "future"
  },
  {
    "date": "2026-12-17",
    "value": 4.0,
    "type": "future"
  },
  {
    "date": "2026-12-18",
    "value": 0.6,
    "type": "future"
  },
  {
    "date": "2026-12-19",
    "value": 9.3,
    "type": "future"
  },
  {
    "date": "2026-12-20",
    "value": 0.6,
    "type": "future"
  },
  {
    "date": "2026-12-21",
    "value": 0.0,
    "type": "future"
  },
  {
    "date": "2026-12-22",
    "value": 4.7,
    "type": "future"
  },
  {
    "date": "2026-12-23",
    "value": 18.7,
    "type": "future"
  },
  {
    "date": "2026-12-24",
    "value": 21.9,
    "type": "future"
  },
  {
    "date": "2026-12-25",
    "value": 8.7,
    "type": "future"
  },
  {
    "date": "2026-12-26",
    "value": 2.7,
    "type": "future"
  }
];

const tempData = [
  {
    "date": "2026-12-06",
    "pastMin": 10.3,
    "pastMax": 16.62
  },
  {
    "date": "2026-12-07",
    "pastMin": -0.15,
    "pastMax": 9.07
  },
  {
    "date": "2026-12-08",
    "pastMin": -1.52,
    "pastMax": 7.92
  },
  {
    "date": "2026-12-09",
    "pastMin": -2.67,
    "pastMax": 7.55
  },
  {
    "date": "2026-12-10",
    "pastMin": -1.48,
    "pastMax": 9.28
  },
  {
    "date": "2026-12-11",
    "pastMin": -1.82,
    "pastMax": 6.35
  },
  {
    "date": "2026-12-12",
    "pastMin": -0.55,
    "pastMax": 12.82
  },
  {
    "date": "2026-12-13",
    "futureMin": 5.6,
    "futureMax": 11.2
  },
  {
    "date": "2026-12-14",
    "futureMin": 0.0,
    "futureMax": 6.3
  },
  {
    "date": "2026-12-15",
    "futureMin": -1.6,
    "futureMax": 0.0
  },
  {
    "date": "2026-12-16",
    "futureMin": -6.2,
    "futureMax": -0.8
  },
  {
    "date": "2026-12-17",
    "futureMin": -2.5,
    "futureMax": 1.6
  },
  {
    "date": "2026-12-18",
    "futureMin": -3.3,
    "futureMax": 0.5
  },
  {
    "date": "2026-12-19",
    "futureMin": -2.6,
    "futureMax": 0.2
  },
  {
    "date": "2026-12-20",
    "futureMin": -7.4,
    "futureMax": -1.1
  },
  {
    "date": "2026-12-21",
    "futureMin": -8.3,
    "futureMax": 2.0
  },
  {
    "date": "2026-12-22",
    "futureMin": 1.8,
    "futureMax": 9.9
  },
  {
    "date": "2026-12-23",
    "futureMin": 1.2,
    "futureMax": 9.9
  },
  {
    "date": "2026-12-24",
    "futureMin": 1.2,
    "futureMax": 6.3
  },
  {
    "date": "2026-12-25",
    "futureMin": -1.1,
    "futureMax": 6.5
  },
  {
    "date": "2026-12-26",
    "futureMin": -5.8,
    "futureMax": -0.7
  }
];

const forecastRiskData = [
  {
    "date": "2026-12-13",
    "rain": 7.8,
    "rainProbability": 96.0,
    "wind": 30.6
  },
  {
    "date": "2026-12-14",
    "rain": 30.1,
    "rainProbability": 95.0,
    "wind": 28.1
  },
  {
    "date": "2026-12-15",
    "rain": 3.9,
    "rainProbability": 75.0,
    "wind": 24.0
  },
  {
    "date": "2026-12-16",
    "rain": 0.0,
    "rainProbability": 4.0,
    "wind": 18.9
  },
  {
    "date": "2026-12-17",
    "rain": 4.0,
    "rainProbability": 58.0,
    "wind": 28.5
  },
  {
    "date": "2026-12-18",
    "rain": 0.6,
    "rainProbability": 33.0,
    "wind": 23.5
  },
  {
    "date": "2026-12-19",
    "rain": 9.3,
    "rainProbability": 3.0,
    "wind": 12.8
  }
];

const historicalSummaryData = [
  {
    "date": "2026-12-06",
    "minTemp": 10.3,
    "maxTemp": 16.62,
    "precipitation": 0.0,
    "solarRadiation": 0.0,
    "windSpeed": 3.14
  },
  {
    "date": "2026-12-07",
    "minTemp": -0.15,
    "maxTemp": 9.07,
    "precipitation": 0.0,
    "solarRadiation": 36.57,
    "windSpeed": 3.28
  },
  {
    "date": "2026-12-08",
    "minTemp": -1.52,
    "maxTemp": 7.92,
    "precipitation": 0.0,
    "solarRadiation": 48.83,
    "windSpeed": 2.22
  },
  {
    "date": "2026-12-09",
    "minTemp": -2.67,
    "maxTemp": 7.55,
    "precipitation": 0.0,
    "solarRadiation": 32.61,
    "windSpeed": 1.15
  },
  {
    "date": "2026-12-10",
    "minTemp": -1.48,
    "maxTemp": 9.28,
    "precipitation": 0.0,
    "solarRadiation": 43.7,
    "windSpeed": 1.17
  },
  {
    "date": "2026-12-11",
    "minTemp": -1.82,
    "maxTemp": 6.35,
    "precipitation": 0.0,
    "solarRadiation": 41.35,
    "windSpeed": 2.35
  },
  {
    "date": "2026-12-12",
    "minTemp": -0.55,
    "maxTemp": 12.82,
    "precipitation": 0.0,
    "solarRadiation": 39.95,
    "windSpeed": 3.06
  }
];

const forecastTableData = [
  {
    "date": "2026-12-13",
    "condition": "Moderate rain",
    "maxTemp": 11.2,
    "minTemp": 5.6,
    "rainMm": 7.8,
    "rainProbability": 96.0,
    "windKmh": 30.6
  },
  {
    "date": "2026-12-14",
    "condition": "Moderate rain",
    "maxTemp": 6.3,
    "minTemp": 0.0,
    "rainMm": 30.1,
    "rainProbability": 95.0,
    "windKmh": 28.1
  },
  {
    "date": "2026-12-15",
    "condition": "Moderate snow",
    "maxTemp": 0.0,
    "minTemp": -1.6,
    "rainMm": 3.9,
    "rainProbability": 75.0,
    "windKmh": 24.0
  },
  {
    "date": "2026-12-16",
    "condition": "Overcast",
    "maxTemp": -0.8,
    "minTemp": -6.2,
    "rainMm": 0.0,
    "rainProbability": 4.0,
    "windKmh": 18.9
  },
  {
    "date": "2026-12-17",
    "condition": "Moderate snow",
    "maxTemp": 1.6,
    "minTemp": -2.5,
    "rainMm": 4.0,
    "rainProbability": 58.0,
    "windKmh": 28.5
  },
  {
    "date": "2026-12-18",
    "condition": "Slight snow",
    "maxTemp": 0.5,
    "minTemp": -3.3,
    "rainMm": 0.6,
    "rainProbability": 33.0,
    "windKmh": 23.5
  },
  {
    "date": "2026-12-19",
    "condition": "Moderate snow",
    "maxTemp": 0.2,
    "minTemp": -2.6,
    "rainMm": 9.3,
    "rainProbability": 3.0,
    "windKmh": 12.8
  }
];

const secondWeekForecastTableData = [
  {
    "date": "2026-12-20",
    "condition": "Slight snow",
    "maxTemp": -1.1,
    "minTemp": -7.4,
    "rainMm": 0.6,
    "rainProbability": 4.0,
    "windKmh": 16.7
  },
  {
    "date": "2026-12-21",
    "condition": "Overcast",
    "maxTemp": 2.0,
    "minTemp": -8.3,
    "rainMm": 0.0,
    "rainProbability": 6.0,
    "windKmh": 24.9
  },
  {
    "date": "2026-12-22",
    "condition": "Slight rain",
    "maxTemp": 9.9,
    "minTemp": 1.8,
    "rainMm": 4.7,
    "rainProbability": 17.0,
    "windKmh": 34.7
  },
  {
    "date": "2026-12-23",
    "condition": "Slight snow",
    "maxTemp": 9.9,
    "minTemp": 1.2,
    "rainMm": 18.7,
    "rainProbability": 30.0,
    "windKmh": 37.2
  },
  {
    "date": "2026-12-24",
    "condition": "Moderate showers",
    "maxTemp": 6.3,
    "minTemp": 1.2,
    "rainMm": 21.9,
    "rainProbability": 30.0,
    "windKmh": 27.4
  },
  {
    "date": "2026-12-25",
    "condition": "Moderate showers",
    "maxTemp": 6.5,
    "minTemp": -1.1,
    "rainMm": 8.7,
    "rainProbability": 19.0,
    "windKmh": 27.5
  },
  {
    "date": "2026-12-26",
    "condition": "Slight snow showers",
    "maxTemp": -0.7,
    "minTemp": -5.8,
    "rainMm": 2.7,
    "rainProbability": 19.0,
    "windKmh": 33.3
  }
];

function formatDateLabel(date) {
  const parts = date.split("-").map(Number);
  const parsedDate = parts.length === 3
    ? new Date(parts[0], parts[1] - 1, parts[2])
    : new Date(2026, parts[0] - 1, parts[1]);
  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function setupCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const chartHeight = Math.max(320, rect.width * 0.58);
  canvas.width = Math.max(1, Math.floor(rect.width * ratio));
  canvas.height = Math.max(1, Math.floor(chartHeight * ratio));
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  return { ctx, width: rect.width, height: chartHeight };
}

function getChartTooltip() {
  let tooltip = document.getElementById("chartTooltip");
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.id = "chartTooltip";
    tooltip.className = "chart-tooltip";
    document.body.appendChild(tooltip);
  }
  return tooltip;
}

function hideChartTooltip() {
  const tooltip = getChartTooltip();
  tooltip.classList.remove("visible");
}

function showChartTooltip(event, target) {
  const tooltip = getChartTooltip();
  tooltip.innerHTML = target.tooltip;
  tooltip.classList.add("visible");

  const offset = 14;
  const tooltipRect = tooltip.getBoundingClientRect();
  let left = event.clientX + offset;
  let top = event.clientY + offset;

  if (left + tooltipRect.width > window.innerWidth - 8) {
    left = event.clientX - tooltipRect.width - offset;
  }
  if (top + tooltipRect.height > window.innerHeight - 8) {
    top = event.clientY - tooltipRect.height - offset;
  }

  tooltip.style.left = `${Math.max(8, left)}px`;
  tooltip.style.top = `${Math.max(8, top)}px`;
}

function setupChartHover(canvas) {
  canvas.addEventListener("mousemove", (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const targets = chartHoverTargets[canvas.id] || [];
    let match = null;

    for (const target of targets) {
      if (target.kind === "bar") {
        if (x >= target.x && x <= target.x + target.width && y >= target.y && y <= target.y + target.height) {
          match = target;
          break;
        }
      } else {
        const distance = Math.hypot(x - target.x, y - target.y);
        if (distance <= target.radius) {
          match = target;
          break;
        }
      }
    }

    canvas.style.cursor = match ? "pointer" : "default";
    if (match) {
      showChartTooltip(event, match);
    } else {
      hideChartTooltip();
    }
  });
  canvas.addEventListener("mouseleave", () => {
    canvas.style.cursor = "default";
    hideChartTooltip();
  });
}

function drawAxes(ctx, width, height, maxValue, labels, yAxisLabel, minValue = 0) {
  const pad = { top: 66, right: 22, bottom: 98, left: 64 };
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, height - pad.bottom);
  ctx.lineTo(width - pad.right, height - pad.bottom);
  ctx.stroke();

  ctx.fillStyle = "#64748b";
  ctx.font = "13px Arial";
  ctx.textAlign = "right";
  ctx.textBaseline = "alphabetic";
  for (let i = 0; i <= 4; i += 1) {
    const value = minValue + ((maxValue - minValue) / 4) * i;
    const y = height - pad.bottom - ((height - pad.top - pad.bottom) * i) / 4;
    ctx.fillText(value.toFixed(0), pad.left - 8, y + 4);
    ctx.strokeStyle = "rgba(215, 222, 232, 0.65)";
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(14, pad.top + (height - pad.top - pad.bottom) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "#334155";
  ctx.font = "15px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(yAxisLabel, 0, 0);
  ctx.restore();

  ctx.textAlign = "center";
  labels.forEach((label, index) => {
    const x = pad.left + ((width - pad.left - pad.right) * (index + 0.5)) / labels.length;

    ctx.strokeStyle = "rgba(215, 222, 232, 0.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, pad.top);
    ctx.lineTo(x, height - pad.bottom);
    ctx.stroke();

    ctx.strokeStyle = "#000000";
    ctx.beginPath();
    ctx.moveTo(x, height - pad.bottom);
    ctx.lineTo(x, height - pad.bottom + 5);
    ctx.stroke();

    ctx.save();
    ctx.translate(x, height - pad.bottom + 8);
    ctx.rotate(Math.PI / 2);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#64748b";
    ctx.font = "13px Arial";
    ctx.fillText(label, 0, 0);
    ctx.restore();
  });
  return pad;
}

function shadeHistoryForecast(ctx, width, height, pad, totalCount, historyCount) {
  if (!totalCount || !historyCount) return;
  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;
  const splitX = pad.left + (plotWidth * historyCount) / totalCount;

  ctx.save();
  ctx.fillStyle = "rgba(168, 50, 50, 0.08)";
  ctx.fillRect(pad.left, pad.top, Math.max(0, splitX - pad.left), plotHeight);
  ctx.fillStyle = "rgba(40, 96, 168, 0.08)";
  ctx.fillRect(splitX, pad.top, Math.max(0, width - pad.right - splitX), plotHeight);
  ctx.restore();
}

function drawLegend(ctx, items, x, y, maxWidth) {
  ctx.font = "11px Arial";
  ctx.textAlign = "left";
  let cursorX = x;
  let cursorY = y;

  items.forEach((item) => {
    const markerWidth = item.kind === "bar" ? 18 : 24;
    const itemWidth = markerWidth + ctx.measureText(item.label).width + 20;
    if (cursorX > x && cursorX + itemWidth > x + maxWidth) {
      cursorX = x;
      cursorY += 18;
    }

    ctx.strokeStyle = item.color;
    ctx.fillStyle = item.color;
    ctx.lineWidth = 2;

    if (item.kind === "bar") {
      ctx.fillRect(cursorX, cursorY - 8, 13, 9);
    } else {
      if (item.dashed) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(cursorX, cursorY - 4);
      ctx.lineTo(cursorX + 18, cursorY - 4);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(cursorX + 9, cursorY - 4, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#334155";
    ctx.fillText(item.label, cursorX + markerWidth, cursorY - 1);
    cursorX += itemWidth;
  });
}

function getExtendedPrecipData() {
  const seen = new Set(precipData.map((item) => `${item.type}:${item.date}`));
  const secondWeek = secondWeekForecastTableData
    .map((row) => ({ date: row.date, value: row.rainMm, type: "future" }))
    .filter((item) => Number.isFinite(item.value) && !seen.has(`${item.type}:${item.date}`));
  return [...precipData, ...secondWeek];
}

function getExtendedTempData() {
  const seen = new Set(tempData.map((item) => (
    `${item.date}:${Number.isFinite(item.futureMin) ? "future" : "past"}`
  )));
  const secondWeek = secondWeekForecastTableData
    .map((row) => ({ date: row.date, futureMin: row.minTemp, futureMax: row.maxTemp }))
    .filter((item) => (
      Number.isFinite(item.futureMin)
      && Number.isFinite(item.futureMax)
      && !seen.has(`${item.date}:future`)
    ));
  return [...tempData, ...secondWeek];
}

function getCombinedForecastRows() {
  return [...forecastTableData, ...secondWeekForecastTableData];
}

function drawPrecipChart() {
  const canvas = document.getElementById("precipChart");
  const { ctx, width, height } = setupCanvas(canvas);
  chartHoverTargets.precipChart = [];
  const chartData = getExtendedPrecipData();
  const labels = chartData.map((item) => formatDateLabel(item.date));
  const maxValue = Math.max(...chartData.map((item) => item.value), 1) * 1.15;
  const pad = drawAxes(ctx, width, height, maxValue, labels, "Precipitation (mm)");
  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;
  const barWidth = Math.max(4, (plotWidth / chartData.length) * 0.58);
  const historyCount = chartData.filter((item) => item.type === "past").length;

  shadeHistoryForecast(ctx, width, height, pad, chartData.length, historyCount);

  drawLegend(ctx, [
    { label: "Historical", color: "#a83232", kind: "bar" },
    { label: "Forecast", color: "#2860a8", kind: "bar" }
  ], pad.left, 24, plotWidth);

  chartData.forEach((item, index) => {
    const x = pad.left + (plotWidth * (index + 0.5)) / chartData.length - barWidth / 2;
    const barHeight = (item.value / maxValue) * plotHeight;
    const y = height - pad.bottom - barHeight;
    ctx.fillStyle = item.type === "past" ? "#a83232" : "#2860a8";
    ctx.fillRect(x, y, barWidth, barHeight);
    chartHoverTargets.precipChart.push({
      kind: "bar",
      x,
      y: Math.min(y, height - pad.bottom - 2),
      width: barWidth,
      height: Math.max(4, barHeight + 2),
      tooltip: `<strong>${formatDateLabel(item.date)}</strong><br>${item.type === "past" ? "Historical" : "Forecast"} precipitation: ${item.value.toFixed(1)} mm`
    });
  });
}

function drawLine(ctx, points, color, dashed) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2;
  if (dashed) ctx.setLineDash([5, 4]);
  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.stroke();
  ctx.setLineDash([]);
  points.forEach((point) => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawTempChart() {
  const canvas = document.getElementById("tempChart");
  const { ctx, width, height } = setupCanvas(canvas);
  chartHoverTargets.tempChart = [];
  const chartData = getExtendedTempData();
  const labels = chartData.map((item) => formatDateLabel(item.date));
  const values = chartData.flatMap((item) => [
    item.pastMin,
    item.pastMax,
    item.futureMin,
    item.futureMax
  ]).filter((value) => Number.isFinite(value));
  const maxValue = Math.max(...values) + 3;
  const minValue = Math.min(...values) - 3;
  const pad = drawAxes(ctx, width, height, maxValue, labels, "Temperature (°C)", minValue);
  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;
  const historyCount = chartData.filter((item) => (
    Number.isFinite(item.pastMin) || Number.isFinite(item.pastMax)
  )).length;

  shadeHistoryForecast(ctx, width, height, pad, chartData.length, historyCount);

  drawLegend(ctx, [
    { label: "Historical min", color: "#a83232", dashed: true },
    { label: "Historical max", color: "#a83232", dashed: false },
    { label: "Future min", color: "#2860a8", dashed: true },
    { label: "Future max", color: "#2860a8", dashed: false }
  ], pad.left, 24, plotWidth);

  function pointFor(item, value) {
    const index = chartData.indexOf(item);
    const x = pad.left + (plotWidth * (index + 0.5)) / chartData.length;
    const y = height - pad.bottom - ((value - minValue) / (maxValue - minValue)) * plotHeight;
    return { x, y, date: item.date, value };
  }

  const pastMin = chartData.filter((item) => Number.isFinite(item.pastMin)).map((item) => pointFor(item, item.pastMin));
  const pastMax = chartData.filter((item) => Number.isFinite(item.pastMax)).map((item) => pointFor(item, item.pastMax));
  const futureMin = chartData.filter((item) => Number.isFinite(item.futureMin)).map((item) => pointFor(item, item.futureMin));
  const futureMax = chartData.filter((item) => Number.isFinite(item.futureMax)).map((item) => pointFor(item, item.futureMax));

  drawLine(ctx, pastMin, "#a83232", true);
  drawLine(ctx, pastMax, "#a83232", false);
  drawLine(ctx, futureMin, "#2860a8", true);
  drawLine(ctx, futureMax, "#2860a8", false);

  [
    ["Historical min", pastMin],
    ["Historical max", pastMax],
    ["Future min", futureMin],
    ["Future max", futureMax]
  ].forEach(([label, points]) => {
    points.forEach((point) => {
      chartHoverTargets.tempChart.push({
        kind: "point",
        x: point.x,
        y: point.y,
        radius: 9,
        tooltip: `<strong>${formatDateLabel(point.date)}</strong><br>${label}: ${point.value.toFixed(1)} °C`
      });
    });
  });
}

function average(values) {
  const valid = values.filter((value) => Number.isFinite(value));
  if (!valid.length) return 0;
  return valid.reduce((sum, value) => sum + value, 0) / valid.length;
}

function updateForecastInsights() {
  const next7Rain = forecastTableData
    .map((row) => row.rainMm)
    .filter((value) => Number.isFinite(value));
  const secondWeekRain = secondWeekForecastTableData
    .map((row) => row.rainMm)
    .filter((value) => Number.isFinite(value));
  const next7RainTotal = next7Rain.reduce((sum, value) => sum + value, 0);
  const next14RainTotal = [...next7Rain, ...secondWeekRain].reduce((sum, value) => sum + value, 0);
  const futureRain = getExtendedPrecipData().filter((item) => item.type === "future");
  const pastRain = precipData.filter((item) => item.type === "past");
  const pastRainTotal = pastRain.reduce((sum, item) => sum + item.value, 0);
  const wettestDay = futureRain.reduce((wettest, item) => (
    item.value > wettest.value ? item : wettest
  ), futureRain[0]);

  document.getElementById("rainTotal").textContent = `${next7RainTotal.toFixed(1)} mm expected in the next 7 days`;
  document.getElementById("rainWettest").textContent = `${next14RainTotal.toFixed(1)} mm expected in the next 14 days. Wettest forecast day: ${formatDateLabel(wettestDay.date)} (${wettestDay.value.toFixed(1)} mm).`;

  const futureMins = tempData.map((item) => item.futureMin).filter((value) => Number.isFinite(value));
  const futureMaxes = tempData.map((item) => item.futureMax).filter((value) => Number.isFinite(value));
  const coldestMin = Math.min(...futureMins);
  const hottestMax = Math.max(...futureMaxes);
  const maxWind = Math.max(...forecastRiskData.map((item) => item.wind));
  const highRainDay = forecastRiskData.find((item) => item.rain >= 10 || item.rainProbability >= 80);
  const riskBadges = [
    {
      label: highRainDay ? `Rain risk ${formatDateLabel(highRainDay.date)}` : "Low rain risk",
      warning: Boolean(highRainDay)
    },
    {
      label: coldestMin <= 2 ? "Frost risk" : "No frost risk",
      warning: coldestMin <= 2
    },
    {
      label: hottestMax >= 30 ? "Heat risk" : "No heat risk",
      warning: hottestMax >= 30
    },
    {
      label: maxWind >= 30 ? `High wind ${maxWind.toFixed(1)} km/h` : "Winds moderate",
      warning: maxWind >= 30
    }
  ];
  document.getElementById("riskBadges").innerHTML = riskBadges.map((badge) => (
    `<span class="risk-badge ${badge.warning ? "warning" : "clear"}">${badge.label}</span>`
  )).join("");

  const pastAvgTemp = average(tempData.map((item) => (
    Number.isFinite(item.pastMin) && Number.isFinite(item.pastMax)
      ? (item.pastMin + item.pastMax) / 2
      : NaN
  )));
  const next7AvgTemp = average(forecastTableData.map((item) => (
    Number.isFinite(item.minTemp) && Number.isFinite(item.maxTemp)
      ? (item.minTemp + item.maxTemp) / 2
      : NaN
  )));
  const next14AvgTemp = average([...forecastTableData, ...secondWeekForecastTableData].map((item) => (
    Number.isFinite(item.minTemp) && Number.isFinite(item.maxTemp)
      ? (item.minTemp + item.maxTemp) / 2
      : NaN
  )));
  const next7TempDelta = next7AvgTemp - pastAvgTemp;
  const next14TempDelta = next14AvgTemp - pastAvgTemp;

  document.getElementById("comparisonTemp").textContent = `Next 7 days will be ${Math.abs(next7TempDelta).toFixed(1)} °C ${next7TempDelta >= 0 ? "warmer" : "cooler"} than the historical period.`;
  document.getElementById("comparisonRain").textContent = `Next 14 days will be ${Math.abs(next14TempDelta).toFixed(1)} °C ${next14TempDelta >= 0 ? "warmer" : "cooler"} than the historical period.`;
}

async function submitSignup(email) {
  if (!SIGNUP_ENDPOINT) {
    const subject = encodeURIComponent("Zentra weekly report signup");
    const body = encodeURIComponent(`Please add this email to the Zentra weekly report list:\n\n${email}`);
    window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${subject}&body=${body}`;
    return "Your email app should open with a prepared request.";
  }

  const response = await fetch(SIGNUP_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, source: "zentra-dashboard" })
  });

  if (!response.ok) {
    throw new Error("Signup request failed.");
  }
  return "Thanks. Your request was submitted.";
}

document.getElementById("signupForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.getElementById("formMessage");
  const email = new FormData(form).get("email");
  message.className = "form-message";
  message.textContent = "Submitting...";

  try {
    const result = await submitSignup(email);
    message.classList.add("success");
    message.textContent = result;
    form.reset();
  } catch (error) {
    message.classList.add("error");
    message.textContent = "The request could not be submitted. Please try again.";
  }
});

document.getElementById("togglePreview").addEventListener("click", (event) => {
  const preview = document.getElementById("emailPreview");
  const compact = preview.classList.toggle("compact");
  event.currentTarget.textContent = compact ? "Full view" : "Compact view";
  event.currentTarget.setAttribute("aria-expanded", String(!compact));
});

function displayValue(value, suffix = "") {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "";
  }
  return `${value}${suffix}`;
}

function formatNdviMetric(value, digits = 2, suffix = "") {
  if (value === null || value === undefined || value === "") {
    return "--";
  }
  const number = Number(value);
  if (!Number.isFinite(number)) {
    return "--";
  }
  return `${number.toFixed(digits)}${suffix}`;
}

function renderReportMetadata() {
  const metaRunTime = document.getElementById("metaRunTime");
  const metaHistoricalPeriod = document.getElementById("metaHistoricalPeriod");
  const metaForecastPeriod = document.getElementById("metaForecastPeriod");

  if (metaRunTime) {
    metaRunTime.textContent = dashboardUpdatedAt;
  }

  if (metaHistoricalPeriod) {
    const firstDate = historicalSummaryData[0]?.date;
    const lastDate = historicalSummaryData[historicalSummaryData.length - 1]?.date;
    metaHistoricalPeriod.textContent = firstDate && lastDate
      ? `${firstDate} to ${lastDate} - ${historicalSummaryData.length} days`
      : "--";
  }

  if (metaForecastPeriod) {
    const forecastRows = [...forecastTableData, ...secondWeekForecastTableData];
    const firstDate = forecastRows[0]?.date;
    const lastDate = forecastRows[forecastRows.length - 1]?.date;
    metaForecastPeriod.textContent = firstDate && lastDate
      ? `${firstDate} to ${lastDate} - ${forecastRows.length} days`
      : "--";
  }
}

function renderDataTables() {
  const historicalBody = document.getElementById("historicalSummaryBody");
  if (historicalBody) {
    historicalBody.innerHTML = historicalSummaryData.map((row) => `
      <tr>
        <td>${row.date}</td>
        <td>${displayValue(row.minTemp)}</td>
        <td>${displayValue(row.maxTemp)}</td>
        <td>${displayValue(row.precipitation)}</td>
        <td>${displayValue(row.solarRadiation)}</td>
        <td>${displayValue(row.windSpeed)}</td>
      </tr>
    `).join("");
  }

  const forecastBody = document.getElementById("forecastTableBody");
  if (forecastBody) {
    forecastBody.innerHTML = getCombinedForecastRows().map((row) => `
      <tr>
        <td>${row.date}</td>
        <td>${row.condition}</td>
        <td>${displayValue(row.maxTemp)}</td>
        <td>${displayValue(row.minTemp)}</td>
        <td>${displayValue(row.rainMm)}</td>
        <td>${displayValue(row.rainProbability, "%")}</td>
        <td>${displayValue(row.windKmh)}</td>
      </tr>
    `).join("");
  }

  const ndviBody = document.getElementById("ndviSummaryBody");
  if (ndviBody) {
    const rows = [
      ["Image date", ndviAcquiredAt || "--", "Sentinel-2 acquisition date used for the NDVI image."],
      ["Scene cloud cover", ndviCloudPercent !== "" ? `${ndviCloudPercent}%` : "--", "Cloud percentage reported for the selected Sentinel-2 scene."],
      ["Average NDVI", formatNdviMetric(ndviStats.mean), "Overall vegetation vigor across valid field pixels."],
      ["Minimum NDVI", formatNdviMetric(ndviStats.min), "Lowest valid value; often bare soil, water, shadow, cloud edge, or stressed vegetation."],
      ["Maximum NDVI", formatNdviMetric(ndviStats.max), "Highest valid value; usually the densest green vegetation."],
      ["NDVI variability", formatNdviMetric(ndviStats.stdDev), "Higher values mean more uneven vegetation conditions across the field."],
      ["High vegetation area", formatNdviMetric(ndviStats.highVegetationPct, 0, "%"), "Share of valid pixels with NDVI >= 0.60."],
      ["Moderate vegetation area", formatNdviMetric(ndviStats.moderateVegetationPct, 0, "%"), "Share of valid pixels with NDVI from 0.30 to 0.60."],
      ["Low/bare/stressed area", formatNdviMetric(ndviStats.lowVegetationPct, 0, "%"), "Share of valid pixels with NDVI < 0.30."]
    ];

    ndviBody.innerHTML = ndviStats && Object.keys(ndviStats).length
      ? rows.map(([metric, value, meaning]) => `
        <tr>
          <td>${metric}</td>
          <td>${value}</td>
          <td>${meaning}</td>
        </tr>
      `).join("")
      : '<tr><td colspan="3">Run weekly_runner_v4 to load NDVI statistics.</td></tr>';
  }
}

function tableToRows(table) {
  return Array.from(table.querySelectorAll("tr")).map((row) => (
    Array.from(row.querySelectorAll("th, td")).map((cell) => cell.textContent.trim())
  ));
}

function downloadSummaryWorkbook() {
  if (typeof XLSX === "undefined") {
    alert("The XLSX download library is still loading. Please try again in a moment.");
    return;
  }

  const tables = document.querySelectorAll(".data-table");
  const pastSummaryTable = tables[0];
  const forecastTable = document.querySelector(".forecast-table");
  const workbook = XLSX.utils.book_new();

  if (pastSummaryTable) {
    const pastSheet = XLSX.utils.aoa_to_sheet(tableToRows(pastSummaryTable));
    XLSX.utils.book_append_sheet(workbook, pastSheet, "Past Summary");
  }

  if (forecastTable) {
    const forecastSheet = XLSX.utils.aoa_to_sheet(tableToRows(forecastTable));
    XLSX.utils.book_append_sheet(workbook, forecastSheet, "14-Day Forecast");
  }

  XLSX.writeFile(workbook, "zentra_summary_tables.xlsx");
}

document.getElementById("downloadSummary").addEventListener("click", downloadSummaryWorkbook);

function drawCharts() {
  drawPrecipChart();
  drawTempChart();
}

setupChartHover(document.getElementById("precipChart"));
setupChartHover(document.getElementById("tempChart"));

function redrawAllCharts() {
  window.dispatchEvent(new Event("resize"));
}

function setupExpandableCharts() {
  const cards = Array.from(document.querySelectorAll(".chart-card"));
  cards.forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("button, a, input, select, textarea")) return;
      event.stopPropagation();
      const alreadyExpanded = card.classList.contains("chart-card-expanded");
      cards.forEach((item) => item.classList.remove("chart-card-expanded"));
      if (!alreadyExpanded) {
        card.classList.add("chart-card-expanded");
      }
      requestAnimationFrame(redrawAllCharts);
    });
  });

  document.addEventListener("click", () => {
    const expanded = document.querySelector(".chart-card-expanded");
    if (!expanded) return;
    expanded.classList.remove("chart-card-expanded");
    requestAnimationFrame(redrawAllCharts);
  });
}

function initSensorMap() {
  const mapElement = document.getElementById("sensorMap");
  if (!mapElement || typeof L === "undefined") {
    return;
  }

  const map = L.map(mapElement, {
    scrollWheelZoom: false
  }).setView([SENSOR_LATITUDE, SENSOR_LONGITUDE], 14);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  L.marker([SENSOR_LATITUDE, SENSOR_LONGITUDE])
    .addTo(map)
    .bindPopup("<strong>ATMOS-41 (z6-27971)</strong>")
    .openPopup();
}

function renderNdviPanel() {
  const image = document.getElementById("ndviImage");
  const frame = image?.closest(".ndvi-frame");
  const date = document.getElementById("ndviDate");
  const empty = document.getElementById("ndviEmpty");
  const stats = document.getElementById("ndviStats");
  const interpretation = document.getElementById("ndviInterpretation");

  if (date) {
    const parts = [];
    if (ndviAcquiredAt) parts.push(ndviAcquiredAt);
    if (ndviCloudPercent !== "") parts.push(`${ndviCloudPercent}% cloud`);
    date.textContent = parts.length ? parts.join(" | ") : "--";
  }

  if (!image || !frame) return;

  if (ndviImageUrl) {
    image.src = ndviImageUrl;
    frame.classList.add("has-image");
  } else {
    image.removeAttribute("src");
    frame.classList.remove("has-image");
    if (empty) {
      empty.textContent = ndviStatusMessage || "Run weekly_runner_v4 with a Google Earth Engine field asset to load NDVI.";
    }
  }

  if (stats) {
    const items = [
      ["Average", ndviStats.mean],
      ["Minimum", ndviStats.min],
      ["Maximum", ndviStats.max],
      ["High vegetation", ndviStats.highVegetationPct, "%"],
      ["Moderate", ndviStats.moderateVegetationPct, "%"],
      ["Low/bare", ndviStats.lowVegetationPct, "%"]
    ].filter(([, value]) => value !== undefined && value !== null && value !== "");

    stats.innerHTML = items.length
      ? items.map(([label, value, suffix = ""]) => `
        <div>
          <span>${label}</span>
          <strong>${Number(value).toFixed(suffix ? 0 : 2)}${suffix}</strong>
        </div>
      `).join("")
      : "";
  }

  if (interpretation) {
    interpretation.textContent = ndviStats.interpretation || "";
  }
}

window.addEventListener("resize", drawCharts);
renderReportMetadata();
renderDataTables();
drawCharts();
updateForecastInsights();
initSensorMap();
renderNdviPanel();
setupExpandableCharts();
