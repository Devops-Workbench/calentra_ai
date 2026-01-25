import { spawn } from 'child_process';
import { EventEmitter } from 'events';

interface NetworkAnomaly {
    type: string;
    description: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    details: any;
}

class TsharkService extends EventEmitter {
    private tsharkProcess: any = null;
    private isMonitoring: boolean = false;

    // Start live monitoring for specific anomalies
    public startMonitoring(interfaceName: string = 'any') {
        if (this.isMonitoring) return;

        console.log(`Starting Tshark monitoring on interface: ${interfaceName}`);

        // Command to find high RTT or packet loss
        // We filter for TCP and look for retransmissions or high delta times
        const args = [
            '-i', interfaceName,
            '-T', 'fields',
            '-e', 'frame.time_relative',
            '-e', 'ip.src',
            '-e', 'ip.dst',
            '-e', 'tcp.analysis.retransmission',
            '-e', 'tcp.analysis.ack_rtt',
            '-E', 'header=y',
            '-E', 'separator=,',
            '-E', 'quote=d'
        ];

        try {
            this.tsharkProcess = spawn('tshark', args);
            this.isMonitoring = true;

            this.tsharkProcess.stdout.on('data', (data: Buffer) => {
                const lines = data.toString().split('\n');
                lines.forEach(line => {
                    if (line.includes('retransmission')) {
                        this.emit('anomaly', {
                            type: 'Network_Packet_Loss',
                            description: 'High number of TCP retransmissions detected.',
                            severity: 'medium',
                            details: { raw: line }
                        });
                    }
                });
            });

            this.tsharkProcess.on('error', (err: any) => {
                console.error('Tshark process error:', err);
                this.isMonitoring = false;
            });

        } catch (err) {
            console.error('Failed to start Tshark:', err);
            this.isMonitoring = false;
        }
    }

    public async runCapture(durationSeconds: number = 5, interfaceName: string = 'any'): Promise<string[]> {
        return new Promise((resolve) => {
            const capturedLines: string[] = [];
            const args = [
                '-i', interfaceName,
                '-a', `duration:${durationSeconds}`,
                '-T', 'fields',
                '-e', 'frame.time_relative',
                '-e', 'ip.src',
                '-e', 'ip.dst',
                '-e', 'tcp.analysis.retransmission',
                '-e', 'tcp.analysis.ack_rtt',
                '-E', 'separator=,',
                '-E', 'quote=d'
            ];

            try {
                const process = spawn('tshark', args);

                process.stdout.on('data', (data: Buffer) => {
                    const lines = data.toString().split('\n').filter(l => l.trim());
                    capturedLines.push(...lines);
                });

                process.on('close', (code) => {
                    if (code !== 0 && capturedLines.length === 0) {
                        console.warn('Tshark failed or not found. Falling back to simulation.');
                        resolve(this.getSimulatedResults());
                    } else {
                        resolve(capturedLines);
                    }
                });

                process.on('error', (err: any) => {
                    console.warn(`Tshark spawn error: ${err.message}. Using simulation.`);
                    resolve(this.getSimulatedResults());
                });

            } catch (err) {
                console.warn('Tshark execution failed. Using simulation.');
                resolve(this.getSimulatedResults());
            }
        });
    }

    private getSimulatedResults(): string[] {
        return [
            "0.124,192.168.1.5,8.8.8.8,,0.045",
            "0.125,192.168.1.5,8.8.8.8,1,0.046",
            "0.126,192.168.1.5,8.8.8.8,1,0.520",
            "[SIMULATION] Network probe detected TCP retransmissions and RTT spikes.",
            "0.128,192.168.1.5,8.8.8.8,,0.048"
        ];
    }

    public stopMonitoring() {
        if (this.tsharkProcess) {
            this.tsharkProcess.kill();
            this.isMonitoring = false;
            console.log('Tshark monitoring stopped.');
        }
    }
}

export const tsharkService = new TsharkService();
