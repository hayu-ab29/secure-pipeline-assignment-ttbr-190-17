resource "aws_security_group" "allow_ssh" {
  name        = "allow_ssh"
  description = "Allow SSH from internal network only"

  ingress {
    description = "SSH from internal VPC"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["10.0.0.0/16"]
  }
}
