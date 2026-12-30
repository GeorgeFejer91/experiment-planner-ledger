using System;
using System.Runtime.InteropServices;
using System.Threading;

public static class SynContact {
    [ComImport, Guid("41320763-F0EC-4B7F-9A2E-B4DA92C80FE7"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Api {
        void Initialize();
        void FindDevice(int connection, int type, ref int handle);
        void CreateDevice(int handle, out Device device);
    }
    [ComImport, Guid("E7D5F8AC-866C-4C8C-AF5F-F28DE4918647"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Device {
        void GetProperty(int property, out int value);
        // Skip the other three device property slots in ISynDevice.
        void _VtblGap1_3();
        void SetEventNotification(IntPtr handle);
        void CreatePacket(out Packet packet);
        [PreserveSig] int LoadPacket(Packet packet);
    }
    [ComImport, Guid("BF9D398B-F631-44B4-8EC0-D3FB3E388B62"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Packet { void GetProperty(int property, out int value); }

    [MTAThread]
    public static int Main() {
        // Only a pipe from the native input service can keep this listener alive.
        if (!Console.IsInputRedirected || !Console.IsOutputRedirected) return 1;
        try {
            var lifetime = new Thread(() => { Console.Read(); Environment.Exit(0); });
            lifetime.IsBackground = true;
            lifetime.Start();
            Listen();
            return 0;
        } catch (Exception) { return 1; }
    }

    static void Listen() {
        var api = (Api)Activator.CreateInstance(Type.GetTypeFromProgID("SynCom.SynAPI", true));
        api.Initialize();
        int handle = -1;
        api.FindDevice(0, 2, ref handle);
        if (handle < 0) throw new InvalidOperationException();
        Device device;
        api.CreateDevice(handle, out device);
        Packet packet;
        device.CreatePacket(out packet);
        // SynCom device properties XDPI, YDPI, XLoSensor, YLoSensor, XHiSensor, YHiSensor.
        int[] calibration = new int[6];
        for (int i = 0; i < calibration.Length; ++i)
            device.GetProperty(0x10000113 + i, out calibration[i]);
        var output = new System.IO.BinaryWriter(Console.OpenStandardOutput());
        using (var signal = new AutoResetEvent(false)) {
            device.SetEventNotification(signal.SafeWaitHandle.DangerousGetHandle());
            try {
                foreach (var value in calibration) output.Write(value);
                output.Flush();
                // A fixed three-int packet. No mouse emulation, Acquire, device
                // writes or timeouts interpreting silence as a finger lift.
                while (true) {
                    int result = device.LoadPacket(packet);
                    // AutoResetEvent can merge notifications. Drain the queue
                    // before sleeping so a final lift cannot be left pending.
                    if (result == unchecked((int)0x80004005)) { // empty SynCom queue
                        signal.WaitOne();
                        continue;
                    }
                    if (result != 0) throw new InvalidOperationException();
                    int flags, x = 0, y = 0;
                    packet.GetProperty(0x10000312, out flags); // SP_FingerState
                    bool present = (flags & 0x2000) != 0; // SF_FingerPresent
                    if (present) {
                        packet.GetProperty(0x10000304, out x); // SP_XRaw
                        packet.GetProperty(0x10000305, out y); // SP_YRaw
                    }
                    output.Write(present ? 1 : 0);
                    output.Write(x);
                    output.Write(y);
                    output.Flush();
                }
            } finally {
                device.SetEventNotification(IntPtr.Zero);
                GC.KeepAlive(api);
            }
        }
    }
}
