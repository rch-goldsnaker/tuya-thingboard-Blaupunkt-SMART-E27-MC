var data = decodeToJson(payload);

var deviceName = data.devId;
var deviceType = "light";

var switchLed = null;
var bright_value_v2 = null;
var temp_value_v2 = null;
var work_mode = null;
var colour_data_v2 = null;

if (data.status != null) {
    for (var i = 0; i < data.status.length; i++) {
        var item = data.status[i];
        if (item.code == "switch_led") {
            switchLed = item.value;
        }
        if (item.code == "bright_value_v2") {
            bright_value_v2 = item.value;
        }
        if (item.code == "temp_value_v2") {
            temp_value_v2 = item.value;
        }
        if (item.code == "work_mode") {
            work_mode = item.value;
        }
        if (item.code == "colour_data_v2") {
            colour_data_v2 = JSON.parse(item.value).h;
        }
        
    }
}

return {
    deviceName: deviceName,
    deviceType: deviceType,

    attributes: {
        switch_led: switchLed,
        bright_value_v2:bright_value_v2,
        temp_value_v2:temp_value_v2,
        work_mode:work_mode,
        colour_data_v2:colour_data_v2
    },

    telemetry: {
        productKey: data.productKey
    }
};